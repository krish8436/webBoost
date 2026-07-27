import { minify as minifyJs } from 'terser'
import { minify as minifyCss } from 'csso'

export type MinifyLanguage = 'css' | 'js' | 'html'

/**
 * Minifies the given source code entirely client-side.
 * Throws a clean, user-facing Error when the input has invalid syntax.
 */
export async function minifyCode(language: MinifyLanguage, code: string): Promise<string> {
  switch (language) {
    case 'js': {
      try {
        const result = await minifyJs(code)
        return result.code ?? ''
      } catch (error) {
        throw new Error(`Invalid JavaScript: ${errorMessage(error)}`)
      }
    }
    case 'css': {
      try {
        return minifyCss(code).css
      } catch (error) {
        throw new Error(`Invalid CSS: ${errorMessage(error)}`)
      }
    }
    case 'html': {
      try {
        return await minifyHtml(code)
      } catch (error) {
        throw new Error(`Invalid HTML: ${errorMessage(error)}`)
      }
    }
    default: {
      const exhaustiveCheck: never = language
      throw new Error(`Unsupported language: ${String(exhaustiveCheck)}`)
    }
  }
}

function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message
  return String(error)
}

// html-minifier-terser pulls in `clean-css`, which touches Node's `process`/`os`
// internals at module load time (crashes in the browser regardless of options).
// Minifying HTML well enough for this tool doesn't need that dependency: protect
// <pre>/<textarea> content from whitespace collapsing, minify embedded <style>/
// <script> blocks with the same csso/terser already used above, strip comments,
// then collapse whitespace between tags.
const PROTECTED_TAG_PATTERN = /<(pre|textarea)([^>]*)>([\s\S]*?)<\/\1>/gi
const PLACEHOLDER_PREFIX = '@@MINIFIER_PROTECTED_BLOCK_'
const PLACEHOLDER_SUFFIX = '@@'

async function replaceAsync(
  input: string,
  pattern: RegExp,
  replacer: (...match: string[]) => Promise<string>,
): Promise<string> {
  const matches: string[][] = []
  input.replace(pattern, (...args) => {
    matches.push(args.slice(0, -2) as string[])
    return ''
  })
  const replacements = await Promise.all(matches.map((match) => replacer(...match)))
  let index = 0
  return input.replace(pattern, () => replacements[index++] ?? '')
}

async function minifyHtml(html: string): Promise<string> {
  const protectedBlocks: string[] = []
  let working = html.replace(PROTECTED_TAG_PATTERN, (match) => {
    const token = `${PLACEHOLDER_PREFIX}${protectedBlocks.length}${PLACEHOLDER_SUFFIX}`
    protectedBlocks.push(match)
    return token
  })

  working = await replaceAsync(working, /<style([^>]*)>([\s\S]*?)<\/style>/gi, async (fullMatch, attrs, css) => {
    if (!css.trim()) return `<style${attrs}></style>`
    try {
      return `<style${attrs}>${minifyCss(css).css}</style>`
    } catch {
      return fullMatch
    }
  })

  working = await replaceAsync(
    working,
    /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi,
    async (fullMatch, attrs, js) => {
      if (!js.trim()) return fullMatch
      try {
        const result = await minifyJs(js)
        return `<script${attrs}>${result.code ?? ''}</script>`
      } catch {
        return fullMatch
      }
    },
  )

  working = working
    .replace(/<!--(?!\[if)[\s\S]*?-->/g, '')
    .replace(/>\s+</g, '><')
    .replace(/[ \t\n\r]{2,}/g, ' ')
    .trim()

  const placeholderPattern = new RegExp(`${PLACEHOLDER_PREFIX}(\\d+)${PLACEHOLDER_SUFFIX}`, 'g')
  return working.replace(placeholderPattern, (_match, index: string) => protectedBlocks[Number(index)] ?? '')
}
