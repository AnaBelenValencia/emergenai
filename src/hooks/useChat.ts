import { useState } from 'react'
import { ChatMessage, IAResponse } from './../components/Chat'
import { sendPrompt } from './../lib/api'

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)

  // Handles prompt submission from the user
  const submitPrompt = async (prompt: string, language: string) => {
    // Add user's message to the message list
    setMessages((prev) => [...prev, { type: 'user', content: prompt }])
    setLoading(true)

    try {
      const response: IAResponse = await sendPrompt(prompt, language)
      // If there's an error, show a fallback error message from the AI
      setMessages((prev) => [...prev, { type: 'ai', content: response }])
    } catch (error) {
      console.error('Error while sending prompt:', error)
      setMessages((prev) => [
        ...prev,
        {
          type: 'ai',
          content: {
            date: '',
            location: '',
            description: '',
            injuries: false,
            owner: false,
            complete: false,
            question:
              'An error occurred while contacting the service. Please try again.'
          }
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const resetChat = () => {
    setMessages([])
  }

  return {
    messages,
    loading,
    submitPrompt,
    resetChat
  }
}
