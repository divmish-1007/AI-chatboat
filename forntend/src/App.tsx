import { useState } from 'react'
import axios from 'axios'
import './App.css'
import ReactMarkdown from 'react-markdown'

type ChatMessage = {
  role: 'user' | 'ai'
  text: string
}

function App() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    const trimmed = message.trim()

    if (!trimmed) {
      setError('Please enter a message')
      return
    }

    const userMessage: ChatMessage = {
      role: 'user',
      text: trimmed,
    }

    setMessages((prev) => [...prev, userMessage])

    setLoading(true)
    setError(null)

    try {
      const res = await axios.post(
        'http://localhost:3000/chat',
        {
          message: trimmed,
        }
      )

      const aiMessage: ChatMessage = {
        role: 'ai',
        text: res.data.response ?? '',
      }

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ])

      setMessage('')
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.error ??
            err.message
        )
      } else {
        setError(
          err instanceof Error
            ? err.message
            : String(err)
        )
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="App">
      <h1 className="title">
        Chat with Dushmannn
      </h1>

      <div className="chat-container">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${
              msg.role === 'user'
                ? 'user-message'
                : 'ai-message'
            }`}
          >
            <div className="message-role">
              {msg.role === 'user'
                ? 'You'
                : 'Dushmannn'}
            </div>

            <ReactMarkdown>
              {msg.text}
            </ReactMarkdown>
          </div>
        ))}

        {loading && (
          <div className="loading">
            Dushmannn is thinking...
          </div>
        )}
      </div>

      {error && (
        <p className="error">
          Error: {error}
        </p>
      )}

      <div className="chat-input">
        <input
          type="text"
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          placeholder="Type your message here..."
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSubmit()
            }
          }}
          disabled={loading}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  )
}

export default App