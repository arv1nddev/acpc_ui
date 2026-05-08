"use client";

import React, { useState, useEffect, useRef } from 'react';
// Mock UUID
const uuidv4 = () => Math.random().toString(36).substring(2) + Date.now().toString(36);

// Inline SVGs for icons
const Icon = ({ path, size = 18, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d={path} />
  </svg>
);

const Search = (p) => <Icon path="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35" {...p} />;
const Moon = (p) => <Icon path="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" {...p} />;
const Plus = (p) => <Icon path="M12 5v14 M5 12h14" {...p} />;
const Paperclip = (p) => <Icon path="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" {...p} />;
const Mic = (p) => <svg width={p.size||18} height={p.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>;
const ArrowRight = (p) => <Icon path="M5 12h14 M12 5l7 7-7 7" {...p} />;
const ChevronDown = (p) => <Icon path="M6 9l6 6 6-6" {...p} />;
const User = (p) => <Icon path="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" {...p} />;
const LogOut = (p) => <Icon path="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9" {...p} />;

// Mock Data
const MOCK_FAQS = {
  Admissions: [
    "What documents are required for ACPC counselling?",
    "When does ACPC registration usually start?",
    "How can I check the official schedule for each counselling round?",
    "How do reservation and category rules work?",
    "Can I retain and upgrade seat in later rounds?",
    "How does choice filling and locking work in ACPC?",
    "What happens if I miss the reporting deadline after allotment?",
    "How is tuition fee decided across institutes?"
  ],
  "Scores & Cutoffs": [
    "What rank is needed for ICT at a top Ahmedabad institute?",
    "How is merit rank calculated?"
  ]
};

const MOCK_SUGGESTIONS = [
  "When does registration open?",
  "Check my eligibility",
  "Fee structure for government colleges",
  "Help me fill choices",
  "MYSY scholarship"
];

export default function ChatBot() {
  const [session, setSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [freeQuestionsCount, setFreeQuestionsCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Initialize session and load local history
  useEffect(() => {
    let currentSession = localStorage.getItem('acpc_session_id');
    let questionCount = parseInt(localStorage.getItem('acpc_question_count') || '0', 10);
    
    if (!currentSession) {
      currentSession = uuidv4();
      localStorage.setItem('acpc_session_id', currentSession);
    }
    
    setSession(currentSession);
    setFreeQuestionsCount(questionCount);

    const savedMessages = localStorage.getItem(`acpc_history_${currentSession}`);
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }
  }, []);

  // Save history on change
  useEffect(() => {
    if (session && messages.length > 0) {
      localStorage.setItem(`acpc_history_${session}`, JSON.stringify(messages));
    }
  }, [messages, session]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (text) => {
    const query = text || inputValue.trim();
    if (!query) return;

    if (!user && freeQuestionsCount >= 5) {
      setIsAuthModalOpen(true);
      return;
    }

    // Add user message
    const newUserMessage = { role: 'user', content: query, id: Date.now() };
    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');
    
    if (!user) {
      const newCount = freeQuestionsCount + 1;
      setFreeQuestionsCount(newCount);
      localStorage.setItem('acpc_question_count', newCount.toString());
    }

    // Mock API Call for bot response
    setIsTyping(true);
    setTimeout(() => {
      const botResponse = { 
        role: 'bot', 
        content: `This is a mock response for: "${query}". In the real app, this will be fetched from the RAG backend endpoint.`,
        id: Date.now() + 1
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleGoogleSignIn = () => {
    // Mock Firebase Sign in
    setUser({ name: 'Student User', email: 'student@example.com' });
    setIsAuthModalOpen(false);
  };

  const handleSignOut = () => {
    setUser(null);
  };

  return (
    <div className="app-container">
      {/* Left Sidebar */}
      <aside className="left-sidebar">
        <div className="brand-header">
          <div className="brand-icon">
            <span style={{ color: '#ff5722' }}>CE</span>
          </div>
          <div>
            <div className="brand-text-main font-serif">
              ACPC <span style={{ color: '#ff5722' }}>Sarthi</span>
            </div>
            <div className="brand-text-sub">Admissions Companion</div>
          </div>
        </div>

        <button className="new-chat-btn" onClick={() => setMessages([])}>
          <Plus size={16} /> New conversation
        </button>

        <div className="recent-chats">
          <div className="recent-heading">Recent</div>
          <div className="chat-history-item">
            <div className="chat-history-title">ewdew</div>
            <div className="chat-history-date">Yesterday</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-bar">
          <div className="status-indicator">
            <div className="dot"></div>
            ONLINE · REPLIES IN SECONDS
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Moon size={18} className="theme-toggle" />
            {user ? (
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <User size={18} />
                <span>{user.name}</span>
                <LogOut size={16} style={{ cursor: 'pointer', marginLeft: '8px' }} onClick={handleSignOut} />
              </div>
            ) : (
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                {5 - freeQuestionsCount} free questions left
              </span>
            )}
          </div>
        </header>

        {messages.length === 0 ? (
          <div className="welcome-screen">
            <h1 className="welcome-title font-serif">Good evening.</h1>
            <h2 className="welcome-subtitle font-serif" style={{ fontStyle: 'italic', color: '#888' }}>
              What can I help you apply for?
            </h2>
            <p className="welcome-desc">
              Navigate ACPC admissions — eligibility, application, choice filling, fees.
            </p>
            <button className="start-btn" onClick={() => document.getElementById('chat-input').focus()}>
              <Plus size={18} /> Start conversation
            </button>
          </div>
        ) : (
          <div className="chat-container">
            {messages.map((msg) => (
              <div key={msg.id} className={`message ${msg.role}`}>
                {msg.content}
              </div>
            ))}
            {isTyping && (
              <div className="message bot">
                <div style={{ display: 'flex', gap: '4px', alignItems: 'center', height: '24px' }}>
                  <span className="dot" style={{ backgroundColor: '#ccc', animation: 'blink 1.4s infinite both' }}></span>
                  <span className="dot" style={{ backgroundColor: '#ccc', animation: 'blink 1.4s infinite both', animationDelay: '0.2s' }}></span>
                  <span className="dot" style={{ backgroundColor: '#ccc', animation: 'blink 1.4s infinite both', animationDelay: '0.4s' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Input Area */}
        <div className="input-container">
          {messages.length === 0 && (
            <div className="suggestions">
              {MOCK_SUGGESTIONS.map((sug, i) => (
                <button key={i} className="suggestion-pill" onClick={() => handleSend(sug)}>
                  {sug}
                </button>
              ))}
            </div>
          )}
          
          <div className="input-box">
            <button className="action-btn"><Paperclip size={18} /></button>
            <input 
              id="chat-input"
              type="text" 
              placeholder="Ask about eligibility, documents, fees, choice filling..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <div className="input-actions">
              <span style={{ fontSize: '13px', color: '#666', border: '1px solid #ddd', padding: '2px 6px', borderRadius: '4px' }}>EN <ChevronDown size={12} style={{ display: 'inline' }} /></span>
              <button className="action-btn"><Mic size={18} /></button>
              <button className="send-btn" onClick={() => handleSend()}>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Right Sidebar - FAQs */}
      <aside className="right-sidebar">
        <div className="faq-heading">Frequently Asked</div>
        <h2 className="faq-title font-serif">Browse by topic</h2>
        
        <div style={{ marginBottom: '24px', position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '10px', color: '#999' }} />
          <input 
            type="text" 
            placeholder="Search 200+ questions" 
            style={{ width: '100%', padding: '10px 10px 10px 36px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none' }}
          />
        </div>

        {Object.entries(MOCK_FAQS).map(([topic, questions], index) => (
          <div key={topic} className="faq-section">
            <div className="faq-section-header">
              <div className={`faq-indicator ${index === 0 ? 'orange' : 'blue'}`}></div>
              <span>{topic}</span>
              <ChevronDown size={14} style={{ marginLeft: 'auto', color: '#999' }} />
            </div>
            <div className="faq-list">
              {questions.map((q, i) => (
                <div key={i} className="faq-item" onClick={() => handleSend(q)}>
                  {q}
                </div>
              ))}
            </div>
          </div>
        ))}
      </aside>

      {/* Authentication Modal */}
      {isAuthModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="font-serif" style={{ fontSize: '24px', marginBottom: '8px' }}>Sign in to continue</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
              You have reached your 5 free questions limit. Please sign in to continue chatting.
            </p>
            <button className="google-btn" onClick={handleGoogleSignIn}>
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" style={{ width: '18px' }} />
              Sign in with Google
            </button>
            <button 
              style={{ marginTop: '16px', background: 'none', border: 'none', color: '#999', cursor: 'pointer', fontSize: '13px' }}
              onClick={() => setIsAuthModalOpen(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
