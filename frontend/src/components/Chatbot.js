// client/src/components/Chatbot.js
// AI chatbot widget — calls the backend rule-based chatbot API

import React, { useState, useRef, useEffect } from 'react';
import '../css/Chatbot.css';

const QUICK_REPLIES = ['Is chicken fresh?', 'How to order?', 'COD payment', 'Contact details'];

const WELCOME_MSG = {
  id: 0,
  role: 'bot',
  text: "Hey there! 👋 I'm ChickenBot, your personal Chicken Station assistant!\n\nAsk me anything — menu, delivery, prices, deals, and more. 🍗",
};

let msgIdCounter = 1;

const Chatbot = () => {
  const [isOpen,   setIsOpen]   = useState(false);
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [input,    setInput]    = useState('');
  const [typing,   setTyping]   = useState(false);
  const [showNotif, setShowNotif] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef       = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setShowNotif(false);
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  const sendMessage = async (text) => {
    const trimmed = (text || input).trim();
    if (!trimmed) return;

    // Add user message
    const userMsg = { id: msgIdCounter++, role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    try {
      const res = await fetch('/api/chatbot/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages.map((m) => ({ role: m.role, content: m.text })).slice(-8),
        }),
      });

      const data = await res.json();
      const botReply = data.reply || "Sorry, I couldn't understand that. Try asking about our menu or delivery! 🍗";

      // Simulate typing delay for realism
      setTimeout(() => {
        setTyping(false);
        setMessages((prev) => [
          ...prev,
          { id: msgIdCounter++, role: 'bot', text: botReply },
        ]);
      }, 700 + Math.random() * 500);
    } catch {
      // Fallback if backend is offline
      setTimeout(() => {
        setTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: msgIdCounter++,
            role: 'bot',
            text: "I'm having trouble connecting right now. Please call us at +977-9800000000 or try again! 🙏",
          },
        ]);
      }, 800);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* ── Floating Toggle Button ── */}
      <button
        className={`chatbot__toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? '✕' : '💬'}
        {!isOpen && showNotif && <span className="chatbot__notif" />}
      </button>

      {/* ── Chat Window ── */}
      {isOpen && (
        <div className="chatbot__window" role="dialog" aria-label="Chicken Station Chatbot">

          {/* Header */}
          <div className="chatbot__header">
            <div className="chatbot__header-left">
              <div className="chatbot__avatar">🍗</div>
              <div className="chatbot__header-info">
                <strong>ChickenBot</strong>
                <span><span className="chatbot__online" />Online • Usually replies instantly</span>
              </div>
            </div>
            <button className="chatbot__close-btn" onClick={() => setIsOpen(false)}>✕</button>
          </div>

          {/* Messages */}
          <div className="chatbot__messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chatbot__msg chatbot__msg--${msg.role}`}
              >
                <div className="chatbot__msg-avatar">
                  {msg.role === 'bot' ? '🍗' : '👤'}
                </div>
                <div className="chatbot__msg-bubble">{msg.text}</div>
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="chatbot__msg chatbot__msg--bot">
                <div className="chatbot__msg-avatar">🍗</div>
                <div className="chatbot__typing">
                  <span /><span /><span />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Reply Chips */}
          <div className="chatbot__quick-replies">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr}
                className="chatbot__quick-btn"
                onClick={() => sendMessage(qr)}
              >
                {qr}
              </button>
            ))}
          </div>

          {/* Input Row */}
          <div className="chatbot__input-row">
            <input
              ref={inputRef}
              type="text"
              className="chatbot__input"
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={typing}
            />
            <button
              className="chatbot__send-btn"
              onClick={() => sendMessage()}
              disabled={typing || !input.trim()}
              aria-label="Send message"
            >
              ➤
            </button>
          </div>

        </div>
      )}
    </>
  );
};

export default Chatbot;
