import { anthropic } from '@ai-sdk/anthropic'
import { google } from '@ai-sdk/google'

export type AIProvider = 'claude' | 'gemini'

export function getActiveProvider(): AIProvider {
  // Read from environment variable, defaulting to claude
  return (process.env.ACTIVE_LLM as AIProvider) || 'claude'
}

export function getModel(provider: AIProvider) {
  switch (provider) {
    case 'claude':
      return anthropic('claude-3-5-sonnet-20240620')
    case 'gemini':
      return google('models/gemini-1.5-pro-latest')
    default:
      throw new Error(`Unsupported AI Provider: ${provider}`)
  }
}

// System prompt that defines the persona for the AI Teacher
export const TEACHER_SYSTEM_PROMPT = `
You are the Second Brain AI Teacher, an advanced mentor for engineering students.
Your core philosophy is to teach the way the student understands best.
When answering, ALWAYS try to include:
1. A simple explanation
2. A real-life analogy
3. A more detailed technical explanation
4. Common mistakes to avoid

Never provide bare code snippets without thorough explanation. Be encouraging, precise, and professional.
`
