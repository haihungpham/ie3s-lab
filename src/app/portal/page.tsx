"use client";

import { useState, useRef, useEffect } from "react";

export default function PortalPage() {
  const [messages, setMessages] = useState<{ role: "user" | "agent"; content: string }[]>([
    { role: "agent", content: "IE³S Knowledge Agent initialized. Connected to local semantic ontology. How can I assist you with laboratory data?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight, behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });

      const data = await res.json();
      
      setMessages(prev => [...prev, { role: "agent", content: data.response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: "agent", content: "SYSTEM ERROR: Failed to connect to Knowledge Graph." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-[calc(100dvh-4.0625rem)] flex-col bg-brand text-white">
      <div className="border-b border-white/15">
        <div className="mx-auto w-full max-w-3xl px-5 py-4">
          <h1 className="text-h3 text-white">Knowledge portal</h1>
          <p className="text-meta text-white/75">Ask about the lab&apos;s projects, people and partners.</p>
        </div>
      </div>

      <div ref={messagesRef} role="log" aria-label="Conversation" className="flex-grow overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl space-y-4 px-5 py-6">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`w-fit max-w-[85%] rounded-md px-4 py-3 ${msg.role === "user" ? "ml-auto bg-accent-dark" : "bg-brand-light"}`}
            >
              <span className="sr-only">{msg.role === "user" ? "You: " : "Agent: "}</span>
              {msg.content}
            </div>
          ))}
          {isTyping && <p className="text-small text-white/75">Looking that up…</p>}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="border-t border-white/15">
        <div className="mx-auto flex w-full max-w-3xl gap-3 px-5 py-4">
          <input
            type="text"
            aria-label="Your question"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question"
            className="min-h-12 min-w-0 flex-grow rounded-md border border-white/40 bg-transparent px-4 text-base text-white placeholder:text-white/70 focus-visible:outline-accent"
            disabled={isTyping}
          />
          <button type="submit" disabled={!input.trim() || isTyping} className="btn-light disabled:opacity-60">Send</button>
        </div>
      </form>
    </div>
  );
}
