import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, Bot, Loader2, Sparkles, Command } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const ChatAi = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Welcome to the Neural Interface. I'm connected to the SpringAI core. How can I assist you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: input }),
      });

      if (!response.ok) throw new Error('Failed to get AI response');

      const data = await response.json();
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Operational failure. Unable to retrieve core response. Connection lost.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col h-[700px] bg-glass rounded-3xl overflow-hidden shadow-2xl border border-white/5">
      {/* Dynamic Header */}
      <div className="px-8 py-6 border-b border-white/5 bg-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-4 h-4 rounded-full bg-accent-blue animate-pulse blur-[4px] absolute inset-0" />
            <div className="w-4 h-4 rounded-full bg-accent-blue" />
          </div>
          <div>
            <h2 className="font-bold text-xl tracking-tight">Neural Chat</h2>
            <p className="text-[10px] text-muted font-bold uppercase tracking-widest leading-none">SpringAI Core v2.4.0</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
          <Command size={14} className="text-muted" />
          <span className="text-[10px] text-muted font-bold">Latency: 24ms</span>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-4 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                  message.role === 'user' ? 'bg-white text-black' : 'bg-accent-blue/20 text-accent-blue border border-accent-blue/30'
                }`}>
                  {message.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                </div>
                <div className="space-y-2">
                   <div className={`p-5 rounded-2xl ${
                     message.role === 'user' 
                       ? 'bg-white text-black font-medium' 
                       : 'bg-white/5 border border-white/10 text-white'
                   }`}>
                     <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{message.content}</p>
                   </div>
                   <p className={`text-[10px] font-bold text-muted/50 uppercase tracking-widest ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                     {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                   </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 border border-white/10">
              <Loader2 size={18} className="animate-spin text-accent-blue" />
              <span className="text-xs font-bold text-muted uppercase tracking-widest">Processing request...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-8 border-t border-white/5 bg-secondary/30 backdrop-blur-xl">
        <form onSubmit={handleSend} className="relative max-w-3xl mx-auto group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message or use commands..."
            disabled={isLoading}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 pr-16 focus:outline-none focus:border-white/30 transition-all font-medium placeholder:text-muted/30"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-white text-black hover:bg-accent-blue hover:text-white rounded-xl shadow-xl transition-all disabled:opacity-20 active:scale-90"
          >
            {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
          </button>
        </form>
        <div className="mt-4 flex justify-center gap-6 opacity-20 pointer-events-none">
           <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white"><Sparkles size={12}/> GPT-4 Engine</div>
           <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white"><Command size={12}/> Secure Link</div>
        </div>
      </div>
    </div>
  );
};

export default ChatAi;
