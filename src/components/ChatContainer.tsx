import { Chat } from './Chat'
import { ChatInput } from './ChatInput'
import { useChat } from './../hooks/useChat'

export function ChatContainer() {
  const { messages, loading, submitPrompt, resetChat } = useChat()

  return (
    <div className="flex h-[90vh] border rounded-lg overflow-hidden shadow-md">
      <div className="w-[70%] bg-gray-50 p-4">
        <Chat messages={messages} />
      </div>
      <div className="w-[30%]">
        <ChatInput
          onSubmit={submitPrompt}
          onReset={resetChat}
          loading={loading}
        />
      </div>
    </div>
  )
}
