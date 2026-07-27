import Anthropic from '@anthropic-ai/sdk'
import { env } from '../config/env.js'
import { ApiError } from '../lib/ApiError.js'

const MODEL = 'claude-sonnet-5'

export interface FindingInput {
  id: string
  category: string
  title: string
  description?: string
  severity: string
}

export interface SuggestionOutput {
  findingId: string
  priority: number
  plainEnglish: string
  suggestedFix: string
  estimatedEffort: 'low' | 'medium' | 'high'
}

const SUGGESTIONS_TOOL = {
  name: 'submit_suggestions',
  description: 'Submit prioritized, plain-English fix suggestions for a list of website audit findings.',
  input_schema: {
    type: 'object' as const,
    properties: {
      suggestions: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            findingId: { type: 'string', description: 'The id of the finding this suggestion addresses' },
            priority: { type: 'integer', description: '1 = fix first, higher numbers = fix later' },
            plainEnglish: { type: 'string', description: 'A short, non-technical explanation of the issue' },
            suggestedFix: { type: 'string', description: 'A concrete, actionable fix a developer can implement' },
            estimatedEffort: { type: 'string', enum: ['low', 'medium', 'high'] },
          },
          required: ['findingId', 'priority', 'plainEnglish', 'suggestedFix', 'estimatedEffort'],
        },
      },
    },
    required: ['suggestions'],
  },
}

let client: Anthropic | null = null

function getClient(): Anthropic {
  if (!env.ANTHROPIC_API_KEY) {
    throw new ApiError(503, 'AI suggestions are not configured (missing ANTHROPIC_API_KEY)', 'ai_not_configured')
  }
  if (!client) {
    client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY })
  }
  return client
}

export async function generateSuggestions(findings: FindingInput[]): Promise<SuggestionOutput[]> {
  if (findings.length === 0) return []

  const anthropic = getClient()

  const findingsList = findings
    .map((f) => `- id: ${f.id} | category: ${f.category} | severity: ${f.severity} | title: ${f.title}${f.description ? ` | detail: ${f.description}` : ''}`)
    .join('\n')

  const message = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 4096,
    tools: [SUGGESTIONS_TOOL],
    tool_choice: { type: 'tool', name: 'submit_suggestions' },
    messages: [
      {
        role: 'user',
        content: `You are a web performance and security expert. Below is a list of findings from an automated website audit (performance, SEO, accessibility, best practices, and security categories). For EACH finding, provide a prioritized, plain-English suggestion a developer can act on immediately.\n\nFindings:\n${findingsList}\n\nCall submit_suggestions with one suggestion per finding id listed above.`,
      },
    ],
  })

  const toolUse = message.content.find((block) => block.type === 'tool_use')
  if (!toolUse || toolUse.type !== 'tool_use') {
    throw new ApiError(502, 'Claude did not return structured suggestions', 'ai_bad_response')
  }

  const parsed = toolUse.input as { suggestions: SuggestionOutput[] }
  return parsed.suggestions
}
