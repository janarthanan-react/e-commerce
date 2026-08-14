import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Bell, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '@/contexts';
import Button from '@/components/ui/Button';
import Countdown from '@/components/ui/Countdown';

export const ComingSoon: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  return (
    <div className="container-x py-24 max-w-lg mx-auto text-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
<div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-800 flex items-center justify-center mx-auto mb-6 animate-float">
          <Zap className="h-9 w-9 text-white fill-white" />
        </div>
        <h1 className="text-3xl font-extrabold text-ink font-display mb-2">Something Awesome is Coming</h1>
        <p className="text-ink-light mb-6">We're working hard to bring you an even better JANZO experience. Stay tuned!</p>
        <div className="flex justify-center mb-6">
          <Countdown targetTime={Date.now() + 1000 * 60 * 60 * 24 * 9} variant="default" />
        </div>
        <div className="flex gap-2 max-w-sm mx-auto mb-4">
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="input" />
          <Button onClick={() => showToast('You\'ll be notified first! 🔔')}><Bell className="h-4 w-4" /> Notify Me</Button>
        </div>
        <Button variant="ghost" onClick={() => navigate('/')}><ArrowLeft className="h-4 w-4" /> Back to Home</Button>
      </motion.div>
    </div>
  );
};

export default ComingSoon;
