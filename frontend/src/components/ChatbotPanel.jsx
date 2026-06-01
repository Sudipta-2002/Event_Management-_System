import { Bot, ChevronRight } from 'lucide-react'

function ChatbotPanel() {
  return (
    <section className="section-shell chatbot-band">
      <div>
        <span className="eyebrow">
          <Bot size={16} /> AI Chatbot
        </span>
        <h2>Need help choosing a package?</h2>
        <p>Ask the StarVnt assistant about budgets, timelines, guest count, venue type, and add-on services.</p>
      </div>
      <div className="chat-card">
        <p className="bot-line">Tell me your event type, city, date, and guest count. I will suggest a package.</p>
        <div className="chat-input">
          <input placeholder="Ask about a package" />
          <button className="icon-button" type="button" aria-label="Send">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default ChatbotPanel
