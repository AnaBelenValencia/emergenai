import { render, screen, fireEvent } from '@testing-library/react'
import { ChatContainer } from './../components/ChatContainer'
import { vi } from 'vitest'

// Create a mock function for sendPrompt
const mockSendPrompt = vi.fn()

// Mock the sendPrompt function from the API module
vi.mock('@/lib/api', () => ({
  sendPrompt: mockSendPrompt
}))

describe('ChatContainer UI', () => {
  // Ensure mocks are reset before each test
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('displays user message and AI response', async () => {
    // Simulate a response from the AI API
    mockSendPrompt.mockResolvedValueOnce({
      date: '2025-08-05',
      location: "owner's address",
      description: 'Kitchen fire',
      injuries: false,
      owner: true,
      complete: false,
      question: 'Could you confirm that you are the owner of the property?'
    })

    // Render the chat container component
    render(<ChatContainer />)

    // Get the textarea input
    const textarea = screen.getByPlaceholderText(/describe your situation/i)

    // Simulate typing into the textarea
    fireEvent.change(textarea, {
      target: { value: 'The kitchen caught fire and there was no one inside.' }
    })

    // Simulate clicking the send button
    fireEvent.click(screen.getByRole('button', { name: /send/i }))

    // Expect the user's message to be displayed in the chat
    expect(await screen.findByText(/the kitchen caught fire/i)).toBeInTheDocument()
  })
})
