import { IAResponse } from './../components/Chat'

// Sends the user's prompt to the backend and returns the parsed AI response
export const sendPrompt = async (prompt: string, language: string): Promise<IAResponse> => {
  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/ia`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ prompt, language })
  })

  // If the response is not OK (status 2xx), throw an error with the response text
  if (!res.ok) {
    const error = await res.text()
    throw new Error(`Error ${res.status}: ${error}`)
  }

  // Parse the JSON body and cast it to the IAResponse type
  const data = await res.json()
  return data as IAResponse
}
