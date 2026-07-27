export type IndentOption = '2' | '4' | 'tab'

export const INDENT_OPTIONS: { value: IndentOption; label: string }[] = [
  { value: '2', label: '2 spaces' },
  { value: '4', label: '4 spaces' },
  { value: 'tab', label: 'Tab' },
]

export function indentOptionToValue(indent: IndentOption): string | number {
  if (indent === 'tab') return '\t'
  return Number(indent)
}

/**
 * Parses raw JSON text and returns the pretty-printed result.
 * Throws the native SyntaxError from JSON.parse on invalid input.
 */
export function formatJson(input: string, indent: IndentOption): string {
  const parsed = JSON.parse(input)
  return JSON.stringify(parsed, null, indentOptionToValue(indent))
}

/**
 * Parses raw JSON text and returns the minified (whitespace-free) result.
 * Throws the native SyntaxError from JSON.parse on invalid input.
 */
export function minifyJson(input: string): string {
  const parsed = JSON.parse(input)
  return JSON.stringify(parsed)
}
