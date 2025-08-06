import './index.css'
import { ChatContainer } from './components/ChatContainer'

function App() {

  console.log('API Base URL:', import.meta.env.VITE_API_BASE_URL)
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900 p-6">
      <h1 className="text-2xl font-bold text-center mb-4 text-green-800">
        EmergenAI
      </h1>
      <ChatContainer />
    </main>
  )
}

export default App
