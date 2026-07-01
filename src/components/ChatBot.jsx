import { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Loader2, Bot, User, ChevronDown } from 'lucide-react';

function formatReply(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>')
    .replace(/━━━━━━━━━━━━━━━━/g, '<hr class="my-1 border-gray-200">')
    .replace(/🔹/g, '▸');
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [unread, setUnread] = useState(0);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const messagesEndRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = useCallback((force) => {
    if (force || messagesEndRef.current) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom(true);
  }, [messages, scrollToBottom]);

  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const isNearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 100;
    setShowScrollBtn(!isNearBottom);
  }, []);

  const sendMessage = useCallback(async (customMsg) => {
    const msg = (customMsg || input).trim();
    if (!msg || loading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: msg }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, session_id: sessionId }),
      });
      const data = await res.json();
      setSessionId(data.session_id);
      if (data.suggestions?.length) {
        setMessages(prev => [...prev, { role: 'bot', content: data.reply, suggestions: data.suggestions }]);
      } else {
        setMessages(prev => [...prev, { role: 'bot', content: data.reply }]);
      }
    } catch {
      setMessages(prev => [...prev, { role: 'bot', content: 'Sorry, I\'m having trouble connecting. Please try again.' }]);
    }
    setLoading(false);
  }, [input, loading, sessionId]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleSuggestion = (text) => {
    sendMessage(text);
  };

  if (!isOpen) {
    return (
      <>
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-2xl transition-all hover:scale-110 hover:shadow-blue-500/30 animate-bounce-slow"
        >
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">{unread}</span>
          )}
          <MessageCircle className="h-6 w-6" />
        </button>
        <style>{`
          @keyframes bounce-slow { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
          .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        `}</style>
      </>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex w-[92vw] max-w-[400px] flex-col rounded-2xl border border-gray-200 bg-white shadow-2xl md:bottom-6 md:right-6" style={{ height: 'min(80vh, 600px)' }}>
      <div className="flex items-center justify-between rounded-t-2xl bg-gradient-to-r from-blue-600 to-blue-800 px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-white/20">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">Dental Assistant</p>
            <p className="text-[10px] text-blue-200">Ankur Dental Clinic</p>
          </div>
        </div>
        <button onClick={() => setIsOpen(false)} className="rounded-full p-1.5 transition-colors hover:bg-white/20">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div ref={scrollContainerRef} onScroll={handleScroll} className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-3">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-center text-gray-400">
            <Bot className="mb-3 h-12 w-12 text-blue-300" />
            <p className="text-sm font-medium text-gray-500">Hi! I'm your dental assistant</p>
            <p className="mt-1 text-xs">Ask me anything about the clinic!</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {['Book Appointment', 'Our Treatments', 'Clinic Hours'].map(s => (
                <button key={s} onClick={() => handleSuggestion(s)} className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-100">{s}</button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
            <div className={`max-w-[85%] ${msg.role === 'user' ? 'order-1' : 'order-1'}`}>
              <div className={`flex items-start gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full ${msg.role === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-500'}`}>
                  {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div>
                  <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user' ? 'bg-blue-600 text-white' : 'border border-gray-200 bg-white text-gray-700'
                  }`} dangerouslySetInnerHTML={{ __html: formatReply(msg.content) }} />
                  {msg.suggestions && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.suggestions.map((s, j) => (
                        <button key={j} onClick={() => handleSuggestion(s)} className="rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-medium text-blue-600 shadow-sm transition-all hover:bg-blue-50 hover:shadow">{s}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start animate-fade-in">
            <div className="flex items-start gap-2">
              <div className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gray-200">
                <Bot className="h-4 w-4 text-gray-500" />
              </div>
              <div className="flex items-center gap-1.5 rounded-2xl border border-gray-200 bg-white px-4 py-3">
                <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
                <span className="text-xs text-gray-400">Typing...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {showScrollBtn && (
        <button onClick={() => scrollToBottom(true)} className="absolute bottom-20 left-1/2 -translate-x-1/2 rounded-full bg-white p-1.5 shadow-lg ring-1 ring-gray-200 transition-colors hover:bg-gray-50">
          <ChevronDown className="h-4 w-4 text-gray-500" />
        </button>
      )}

      <div className="border-t border-gray-200 bg-white p-3">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            className="flex-1 rounded-xl border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm outline-none transition-colors focus:border-blue-400 focus:bg-white"
            disabled={loading}
          />
          <button onClick={() => sendMessage()} disabled={loading || !input.trim()} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-600 text-white transition-colors hover:bg-blue-700 disabled:opacity-50">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.25s ease-out; }
      `}</style>
    </div>
  );
}
