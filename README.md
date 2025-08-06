# EmergenAI – Frontend
This is the frontend application for EmergenAI, a web interface where users can describe emergency-like situations in natural language and receive structured information in JSON format, powered by a generative AI.

## Tech Stack
- **Framework:** React + Vite
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Testing:** Vitest + React Testing Library
- **API Integration:** Environment-configurable backend URL

### Getting Started
1. Install dependencies
```bash
npm install
```

2. Configure environment variables
Create a .env file in the root of the frontend with the following:

```env
VITE_API_BASE_URL=http://localhost:3000
```
Replace the value with your actual backend base URL.

3. Run the development server
```bash
npm run dev
```

### Project Structure
```bash
/
├── components/
│   ├── Chat.tsx           # Displays messages in chat bubbles
│   ├── ChatInput.tsx      # Text area and buttons for input
│   └── ChatContainer.tsx  # Layout and connection to chat logic
├── hooks/
│   └── useChat.ts         # Custom hook for managing chat logic
├── lib/
│   └── api.ts             # sendPrompt function for backend API call
├── __tests__/
│   └── *.test.tsx         # Frontend tests
├── App.tsx                # Root component
├── index.css              # TailwindCSS config
├── main.tsx               # Entry point
└── vite.config.ts         # Vite configuration

```

### Testing
We use Vitest and React Testing Library to test UI components and interactions.

#### Run tests
```bash
npm run test
```

### Example tests included
- Renders app title
- Shows user and AI chat bubbles
- Simulates user input and validates response rendering
- Features
- Real-time chat-like interface

### Functionality
- Handles multiline input and keyboard shortcuts
- Displays follow-up questions from the AI if information is incomplete
- Auto-scroll to latest messages
- Clear and reset chat functionality

### Developer Notes
- All chat logic is encapsulated inside the useChat hook for reusability.
- The sendPrompt function abstracts communication with the backend.
- TailwindCSS is used for fast and consistent styling.
- AI responses are expected to conform to a specific schema (IAResponse) and are validated visually before display.
- Designed with clean architecture and developer experience in mind.
