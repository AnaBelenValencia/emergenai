import { useEffect, useRef } from 'react'

// Type returned by the AI response
export type IAResponse = {
  date: string
  location: string
  description: string
  injuries: boolean
  owner: boolean
  complete: boolean
  question: string
}

export type ChatMessage =
  | { type: 'user'; content: string }
  | { type: 'ai'; content: IAResponse }

type ChatProps = {
  messages: ChatMessage[]
}

export function Chat({ messages }: ChatProps) {
  // Reference to the bottom of the chat to enable auto-scroll
  const bottomRef = useRef<HTMLDivElement | null>(null)

  // Scroll to bottom every time a new message is added
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="h-full overflow-y-auto pr-4 space-y-4">
      {messages.map((msg, idx) => {
        if (msg.type === 'user') {
          return (
            <div key={idx} className="flex justify-end">
              <div className="bg-green-100 text-gray-900 p-3 rounded-xl max-w-[70%]">
                {msg.content}
              </div>
            </div>
          )
        }

        if (msg.type === 'ai') {
          if (msg.content.complete) {
            return (
              <div
                key={idx}
                className="text-center text-green-700 font-semibold py-4"
              >
                Thank you for your cooperation. We will proceed to dispatch emergency services.
              </div>
            )
          }

          return (
            <div key={idx} className="flex justify-start">
              <div className="bg-gray-200 text-gray-800 p-3 rounded-xl max-w-[70%]">
                {msg.content.question}
              </div>
            </div>
          )
        }

        return null
      })}

      <div ref={bottomRef} />
    </div>
  )
}
