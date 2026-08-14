import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, RotateCcw } from 'lucide-react';
import { useStore } from '@/contexts';
import Button from '@/components/ui/Button';
import Breadcrumb from '@/components/ui/Breadcrumb';

export const OTP: React.FC = () => {
  const navigate = useNavigate();
  const { login, showToast } = useStore();
  const [digits, setDigits] = useState(['', '', '', '']);

  const handleChange = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return;
    const next = [...digits];
    next[i] = v;
    setDigits(next);
    if (v && i < 3) document.getElementById(`otp-${i + 1}`)?.focus();
  };

  const verify = () => {
    if (digits.join('').length === 4) {
      login('user@janzo.in', 'Janzo User');
      showToast('Account verified! Welcome 🎉');
      navigate('/');
    } else {
      showToast('Please enter all 4 digits', 'error');
    }
  };

  return (
    <div className="container-x py-16 max-w-md mx-auto">
      <Breadcrumb items={[{ label: 'OTP Verification' }]} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-8 text-center">
        <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-4"><ShieldCheck className="h-7 w-7" /></div>
        <h1 className="text-xl font-extrabold text-ink font-display mb-2">Enter OTP</h1>
        <p className="text-sm text-ink-light mb-6">We sent a 4-digit code to your mobile</p>
        <div className="flex gap-3 justify-center mb-6">
          {digits.map((d, i) => (
            <input
              key={i} id={`otp-${i}`} value={d}
              onChange={(e) => handleChange(i, e.target.value)}
              className="w-14 h-16 text-center text-2xl font-extrabold border-2 border-line rounded-2xl outline-none focus:border-primary focus:shadow-glow transition-all"
              inputMode="numeric" maxLength={1}
            />
          ))}
        </div>
        <Button fullWidth size="lg" onClick={verify}>Verify OTP</Button>
        <button className="mt-4 text-sm text-ink-light hover:text-ink flex items-center justify-center gap-1 w-full">
          <RotateCcw className="h-4 w-4" /> Resend OTP (00:30)
        </button>
        <Link to="/login" className="block mt-2 text-sm text-primary font-semibold hover:underline">Change number</Link>
      </motion.div>
    </div>
  );
};

export default OTP;
