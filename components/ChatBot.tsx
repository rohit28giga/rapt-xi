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
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(17,17,17,0.14)] bg-[var(--accent)] text-[#111111] shadow-[0_10px_24px_-12px_rgba(11,12,11,0.45)] hover:bg-[#d3f53a]"
        >
          <MessageSquare className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="card card-shadow flex h-[min(580px,calc(100vh-110px))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#141714] text-[var(--accent)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-[0.9rem] font-semibold tracking-[-0.01em] t-ink">Rapt XI</div>
                <div className="text-[0.7rem] t-muted">Assistant · features, pricing, team</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line-strong)] t-ink hover:bg-[var(--surface-2)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[86%] whitespace-pre-line rounded-xl px-3.5 py-2.5 text-[0.82rem] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[var(--ink)] font-medium text-[var(--bg)]'
                      : 'border border-[var(--line)] bg-[var(--surface-2)] t-ink'
                  }`}
                >
                  {msg.content}
                </div>
                <span className="mono-label mt-1.5 !text-[0.52rem]">
                  {msg.role === 'user' ? 'You' : 'Rapt XI'}
                </span>
              </div>
            ))}

            {isTyping && (
              <div className="flex flex-col items-start">
                <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-3.5 py-2.5 text-[0.76rem] t-muted">
                  Thinking…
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
                className="field !rounded-lg !px-3.5 !py-2.5 !text-[0.82rem]"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[#111111] hover:bg-[#d3f53a] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 px-1 text-[0.64rem] t-muted">
              Answers are generated by AI. Check important details before you rely on them.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
