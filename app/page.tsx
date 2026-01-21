'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  type: 'user' | 'bot'
  content: string
  suggestions?: string[]
}

const faqData: { [key: string]: { answer: string; keywords: string[] } } = {
  'find-traveler': {
    answer: 'Browse available travelers and choose one based on their route and availability.',
    keywords: ['find', 'traveler', 'browse', 'choose', 'route', 'availability']
  },
  'send-package': {
    answer: 'Check for preferred traveller based on your desired origin and destination, connect and arrange delivery.',
    keywords: ['send', 'package', 'shipment', 'origin', 'destination', 'deliver', 'how']
  },
  'prohibited-items': {
    answer: 'Restricted items include illegal substances, hazardous materials, and perishable goods. For more information, please refer to prohibited items list.',
    keywords: ['prohibited', 'restricted', 'illegal', 'hazardous', 'perishable', 'banned', 'allowed', 'items']
  },
  'insurance': {
    answer: 'Currently, we do not offer any insurance. However, we are working towards it and will update the users soon.',
    keywords: ['insurance', 'cover', 'protection', 'guarantee']
  }
}

const suggestedQuestions = [
  'How do I find a traveler?',
  'How can I send a package?',
  'What items are prohibited?',
  'Is there insurance?'
]

function findBestMatch(query: string): string {
  const lowercaseQuery = query.toLowerCase()
  let bestMatch = ''
  let highestScore = 0

  for (const [key, data] of Object.entries(faqData)) {
    let score = 0
    for (const keyword of data.keywords) {
      if (lowercaseQuery.includes(keyword)) {
        score += 1
      }
    }
    if (score > highestScore) {
      highestScore = score
      bestMatch = key
    }
  }

  if (highestScore > 0) {
    return faqData[bestMatch].answer
  }

  return "I'm sorry, I couldn't find an answer to that question. Please try asking about finding travelers, sending packages, prohibited items, or insurance. You can also rephrase your question or click one of the suggested questions."
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      type: 'bot',
      content: 'Hello! I\'m the OrbisLinks FAQ assistant. How can I help you today?',
      suggestions: suggestedQuestions
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSend = async (text?: string) => {
    const messageText = text || input
    if (!messageText.trim()) return

    const userMessage: Message = {
      type: 'user',
      content: messageText
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 800))

    const answer = findBestMatch(messageText)
    const botMessage: Message = {
      type: 'bot',
      content: answer,
      suggestions: suggestedQuestions
    }

    setIsTyping(false)
    setMessages(prev => [...prev, botMessage])
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend()
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1>OrbisLinks FAQ</h1>
        <p>Get instant answers to your questions</p>
      </div>

      <div className="chat-container">
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.type}`}>
            <div className="avatar">
              {message.type === 'bot' ? '🤖' : '👤'}
            </div>
            <div>
              <div className="message-content">
                {message.content}
              </div>
              {message.suggestions && message.type === 'bot' && (
                <div className="suggestions">
                  {message.suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      className="suggestion-btn"
                      onClick={() => handleSend(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="message bot">
            <div className="avatar">🤖</div>
            <div className="message-content">
              <div className="typing-indicator">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      <div className="input-container">
        <div className="input-wrapper">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask a question..."
            disabled={isTyping}
          />
        </div>
        <button
          className="send-btn"
          onClick={() => handleSend()}
          disabled={isTyping || !input.trim()}
        >
          Send
        </button>
      </div>
    </div>
  )
}
