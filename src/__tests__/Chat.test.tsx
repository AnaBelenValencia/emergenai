import { render, screen } from '@testing-library/react'
import { Chat, ChatMessage } from './../components/Chat'

describe('Chat component', () => {
  it('displays balloons for user and AI messages', () => {
    // Define a list of messages simulating a conversation
    const messages: ChatMessage[] = [
      { type: 'user', content: 'Hello AI' },
      {
        type: 'ai',
        content: {
          date: '2025-08-05',
          location: "owner's address",
          description: 'Fire',
          injuries: false,
          owner: true,
          complete: false,
          question: 'Where did the event occur?'
        }
      },
      {
        type: 'ai',
        content: {
          date: '2025-08-05',
          location: "owner's address",
          description: 'Fire',
          injuries: false,
          owner: true,
          complete: true,
          question: ''
        }
      }
    ]

    // Render the Chat component with the mock messages
    render(<Chat messages={messages} />)

    // Expect user message to appear
    expect(screen.getByText('Hello AI')).toBeInTheDocument()

    // Expect the AI follow-up question to be displayed
    expect(screen.getByText('Where did the event occur?')).toBeInTheDocument()

    // Expect a thank-you message to be shown when interaction completes
    expect(
      screen.getByText(/Thank you for your cooperation/i)
    ).toBeInTheDocument()
  })
})
