import { render, screen } from '@testing-library/react'
import App from '../App'

// Test that verifies the application title is rendered
test('renders app title', () => {
  render(<App />)

  // Look for the title text and assert it is in the document
  expect(screen.getByText(/EmergenAI/i)).toBeInTheDocument()
})
