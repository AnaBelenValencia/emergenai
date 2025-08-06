import { useState } from 'react'

type ChatInputProps = {
  onSubmit: (prompt: string) => void
  onReset: () => void
  loading?: boolean
}

export function ChatInput({ onSubmit, onReset, loading }: ChatInputProps) {
  const [input, setInput] = useState('')

  // Trigger the send action if input is not empty
  const handleSend = () => {
    if (input.trim()) {
      onSubmit(input.trim())
      setInput('')
    }
  }

  // Handle "Enter" key to submit, but allow line breaks with Shift+Enter
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="h-full flex flex-col justify-between gap-4 bg-white border-l border-gray-300 p-4">
      <div className="flex-1">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe your situation here..."
          className="w-full h-full resize-none border rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="flex-1 bg-green-600 text-white py-2 rounded-md disabled:opacity-50"
        >
          {loading ? 'Sending...' : 'Send'}
        </button>

        <button
          onClick={onReset}
          className="bg-gray-200 text-gray-800 py-2 px-4 rounded-md"
        >
          New Chat
        </button>
      </div>
    </div>
  )
}
