import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, X, Bot, User, Smile } from 'lucide-react';
import { useStore } from '@/contexts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';

interface Msg { id: number; from: 'user' | 'bot'; text: string; time: string }

const autoReplies = [
  'Thanks for reaching out! A JANZO specialist will be with you shortly. 👋',
  'Great question! Our delivery usually takes 15-40 minutes in Madurai. 🛵',
  'You can apply coupons in your cart or on the Offers page. 🎟️',
  'We offer free delivery on orders above ₹499! 🚚',
  'Is there anything else I can help you with? 😊',
];

export const LiveChat: React.FC = () => {
  const { user, showToast } = useStore();
  const [messages, setMessages] = useState<Msg[]>([
    { id: 1, from: 'bot', text: 'Hi! Welcome to JANZO support. How can I help you today?', time: '12:00' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing]);

  const send = () => {
    if (!input.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((m) => [...m, { id: Date.now(), from: 'user', text: input, time: now }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const reply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
      setMessages((m) => [...m, { id: Date.now(), from: 'bot', text: reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
      setTyping(false);
    }, 1200);
  };

  const quick = [
    'Where is my order?',
    'How do I apply a coupon?',
    'Return a product',
    'Track delivery',
  ];

  return (
    <div className="container-x py-6 max-w-3xl">
      <Breadcrumb items={[{ label: 'Live Chat' }]} />
      <PageHeader title="Live Chat" subtitle="Talk to us in real-time" icon={<MessageCircle className="h-6 w-6" />} gradient="from-success to-emerald-700" />

      <div className="card flex flex-col h-[600px] overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-line/60 bg-gradient-to-r from-primary to-emerald-600 text-white flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"><Bot className="h-6 w-6" /></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-secondary border-2 border-primary" />
          </div>
          <div>
            <p className="font-bold">JANZO Support</p>
            <p className="text-xs text-white/80">Online · Replies instantly</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
              <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${m.from === 'user' ? 'bg-primary text-white rounded-br-md' : 'bg-white text-ink shadow-soft rounded-bl-md'}`}>
                <div className="flex items-start gap-2">
                  {m.from === 'bot' && <Bot className="h-4 w-4 mt-0.5 text-primary shrink-0" />}
                  {m.from === 'user' && <User className="h-4 w-4 mt-0.5 shrink-0 opacity-70" />}
                  <div>
                    <p className="leading-relaxed">{m.text}</p>
                    <p className={`text-[9px] mt-1 ${m.from === 'user' ? 'text-white/70' : 'text-ink-light'}`}>{m.time}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="bg-white shadow-soft rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1">
                {[0, 1, 2].map((i) => <span key={i} className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Quick replies */}
        <div className="px-4 pb-2 pt-1 flex gap-2 flex-wrap bg-white">
          {quick.map((q) => (
            <button key={q} onClick={() => { setInput(q); }} className="chip !text-[11px]">{q}</button>
          ))}
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-line/60 flex items-center gap-2">
          <button className="p-2 text-ink-light hover:text-primary"><Smile className="h-5 w-5" /></button>
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Type your message..." className="flex-1 bg-gray-100 rounded-2xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30" />
          <button onClick={send} className="p-3 rounded-2xl bg-primary text-white hover:bg-primary-600 transition-colors"><Send className="h-5 w-5" /></button>
        </div>
      </div>
    </div>
  );
};

export default LiveChat;
