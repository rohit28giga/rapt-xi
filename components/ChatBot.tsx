import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { generateRaptResponse } from '../services/gemini';
import { Message } from '../types';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hi, I'm Rapt XI. Ask me about features, pricing or the team." },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const response = await generateRaptResponse(userMsg);
      setMessages((prev) => [...prev, { role: 'model', content: response }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'model', content: 'Connection lost. Please try again in a moment.' },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-4 z-[100] font-sans md:bottom-8 md:right-8">
      {/* Floating button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Rapt XI assistant"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[#111111] shadow-[0_18px_40px_-12px_rgba(190,225,20,0.85)] transition-transform duration-300 hover:scale-105 active:scale-95"
        >
          <span className="absolute -inset-1 rounded-full border border-[var(--accent)] opacity-40 animate-pulse-ring" />
          <MessageSquare className="relative h-6 w-6" />
          <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-[var(--bg)] bg-[var(--ink)]" />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="glass flex h-[min(600px,calc(100vh-110px))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[28px]">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#111111] text-[#DFFF45]">
                <Sparkles className="h-4.5 w-4.5" />
              </span>
              <div>
                <div className="text-[0.92rem] font-extrabold tracking-tight t-ink">Rapt XI</div>
                <div className="text-[0.68rem] t-muted">Assistant · features, pricing, team</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] t-ink transition-colors hover:bg-[var(--surface)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[86%] whitespace-pre-line rounded-2xl px-4 py-3 text-[0.82rem] leading-relaxed ${
                    msg.role === 'user'
                      ? 'rounded-br-md bg-[#111111] font-medium text-white'
                      : 'rounded-bl-md border border-[var(--line)] bg-[var(--chip-bg)] t-ink'
                  }`}
                >
                  {msg.content}
                </div>
                <span className="mono-label mt-1.5 !text-[0.5rem]">
                  {msg.role === 'user' ? 'You' : 'Rapt XI'}
                </span>
              </div>
            ))}

            {isTyping && (
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-[var(--line)] bg-[var(--chip-bg)] px-4 py-3">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--ink)]"
                      style={{ animationDelay: `${d * 0.15}s` }}
                    />
                  ))}
                  <span className="ml-1 text-[0.7rem] t-muted">Thinking…</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-[var(--line)] p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSend();
                }}
                placeholder="Ask about Rapt XI…"
                aria-label="Ask Rapt XI a question"
                className="min-w-0 flex-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-[0.82rem] t-ink placeholder:text-[var(--muted)] focus:border-[var(--ink)] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[#111111] transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 px-2 text-[0.6rem] t-muted">
              Answers are generated by AI. Check important details before you rely on them.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
