import { streamText } from 'ai'
import { getActiveProvider, getModel, TEACHER_SYSTEM_PROMPT } from '@/lib/ai/provider'

// Allow streaming responses up to 30 seconds
export const maxDuration = 30

export async function POST(req: Request) {
  const { messages } = await req.json()
  
  const provider = getActiveProvider()
  const model = getModel(provider)

  const result = await streamText({
    model,
    system: TEACHER_SYSTEM_PROMPT,
    messages,
  })

  return result.toDataStreamResponse()
}
