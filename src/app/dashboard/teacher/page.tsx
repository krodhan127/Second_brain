"use client"

import { useChat } from 'ai/react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bot, User, Send, Loader2 } from "lucide-react"
import { useEffect, useRef } from "react"

export default function TeacherPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto w-full border rounded-xl overflow-hidden bg-white dark:bg-zinc-950 shadow-sm">
      <div className="bg-zinc-50 dark:bg-zinc-900 border-b p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
            <Bot size={24} />
          </div>
          <div>
            <h2 className="font-semibold text-lg">AI Teacher</h2>
            <p className="text-sm text-zinc-500">Always here to help you understand.</p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 p-6" ref={scrollRef}>
        <div className="space-y-6 pb-6">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-zinc-500 mt-20">
              <Bot size={48} className="text-zinc-300 dark:text-zinc-700" />
              <p className="text-lg">What would you like to learn today?</p>
            </div>
          )}
          
          {messages.map(m => (
            <div key={m.id} className={`flex gap-4 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {m.role === 'assistant' && (
                <div className="h-8 w-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <Bot size={18} />
                </div>
              )}
              
              <div className={`px-4 py-3 rounded-2xl max-w-[80%] ${
                m.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-br-none' 
                  : 'bg-zinc-100 dark:bg-zinc-800 rounded-tl-none'
              }`}>
                <div className="prose dark:prose-invert prose-sm max-w-none whitespace-pre-wrap">
                  {m.content}
                </div>
              </div>

              {m.role === 'user' && (
                <div className="h-8 w-8 bg-zinc-200 dark:bg-zinc-700 rounded-full flex items-center justify-center shrink-0">
                  <User size={18} />
                </div>
              )}
            </div>
          ))}
          
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
            <div className="flex gap-4 justify-start">
              <div className="h-8 w-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                <Bot size={18} />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 rounded-tl-none flex items-center gap-2">
                <Loader2 size={16} className="animate-spin text-zinc-500" />
                <span className="text-sm text-zinc-500">Thinking...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 bg-white dark:bg-zinc-950 border-t">
        <form onSubmit={handleSubmit} className="flex gap-2 relative">
          <Input 
            value={input} 
            onChange={handleInputChange} 
            placeholder="Ask a question..." 
            className="flex-1 pr-12 rounded-full border-zinc-300 focus-visible:ring-blue-500"
          />
          <Button 
            type="submit" 
            size="icon"
            disabled={!input.trim() || isLoading}
            className="absolute right-1 top-1 h-8 w-8 rounded-full bg-blue-600 hover:bg-blue-700"
          >
            <Send size={16} />
          </Button>
        </form>
      </div>
    </div>
  )
}
