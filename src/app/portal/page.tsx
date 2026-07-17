"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import LogoMark from "@/components/ui/LogoMark";

export default function PortalPage() {
  const [messages, setMessages] = useState<{ role: "user" | "agent"; content: string }[]>([
    { role: "agent", content: "IE³S Knowledge Agent initialized. Connected to local semantic ontology. How can I assist you with laboratory data?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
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
    <div className="bg-[#081A29] min-h-screen flex flex-col font-mono selection:bg-accent selection:text-brand">
      {/* Header */}
      <header className="border-b border-white/5 bg-[#06131F] p-4 flex justify-between items-center z-10 sticky top-0">
        <div className="flex items-center gap-3">
          <Link href="/" className="w-6 h-8 text-brand hover:scale-105 transition-transform">
            <LogoMark className="w-full h-full" />
          </Link>
          <div>
            <h1 className="text-white font-bold text-xs uppercase tracking-widest leading-none">IE³S PORTAL</h1>
            <span className="text-[9px] text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
              Agent Online
            </span>
          </div>
        </div>
        <Link href="/" className="text-[10px] font-bold text-zinc-400 hover:text-white transition-colors uppercase tracking-widest border border-white/10 px-3 py-1.5 rounded-sm bg-white/5 hover:bg-white/10">
          Exit Portal
        </Link>
      </header>

      {/* Chat Area */}
      <main className="flex-grow flex flex-col max-w-4xl mx-auto w-full p-4 md:p-8 overflow-y-auto custom-scrollbar relative">
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none z-0" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        
        <div className="flex-grow flex flex-col justify-end space-y-6 z-10">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] md:max-w-[75%] p-4 border rounded-sm ${
                msg.role === "user" 
                  ? "bg-brand/10 border-brand/30 text-zinc-200" 
                  : "bg-white/5 border-white/10 text-zinc-300"
              }`}>
                <span className="block text-[9px] uppercase tracking-widest font-bold mb-2 opacity-50">
                  {msg.role === "user" ? "GUEST_USER" : "SYS_AGENT"}
                </span>
                <p className="text-sm md:text-[15px] leading-relaxed font-sans">{msg.content}</p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white/5 border border-white/10 p-4 rounded-sm">
                 <span className="block text-[9px] uppercase tracking-widest font-bold mb-2 opacity-50 text-zinc-300">SYS_AGENT</span>
                 <div className="flex items-center gap-1.5 h-5">
                   <div className="w-1.5 h-1.5 bg-accent/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                   <div className="w-1.5 h-1.5 bg-accent/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                   <div className="w-1.5 h-1.5 bg-accent/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                 </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <div className="border-t border-white/5 bg-[#06131F] p-4 z-10">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="relative flex items-center">
            <span className="absolute left-4 text-accent font-bold animate-pulse">&gt;</span>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Query the knowledge graph..."
              className="w-full bg-black/50 border border-white/10 text-white placeholder-zinc-600 pl-10 pr-16 py-4 rounded-sm focus:outline-none focus:border-brand/50 focus:ring-1 focus:ring-brand/50 transition-all font-sans text-sm"
              disabled={isTyping}
            />
            <button 
              type="submit" 
              disabled={!input.trim() || isTyping}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand hover:bg-brand-light text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-sm"
            >
              Send
            </button>
          </form>
          <div className="text-center mt-3">
             <p className="text-[10px] text-zinc-600 uppercase tracking-widest">
               Local Semantic Engine v1.0.0 ▪ No external APIs connected
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
