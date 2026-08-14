import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Breadcrumb from '@/components/ui/Breadcrumb';

export const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) { alert('Enter a valid email'); return; }
    setSent(true);
  };

  return (
    <div className="container-x py-16 max-w-md mx-auto">
      <Breadcrumb items={[{ label: 'Forgot Password' }]} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-8 text-center">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4"><Mail className="h-7 w-7" /></div>
        <h1 className="text-xl font-extrabold text-ink font-display mb-2">Reset Password</h1>
        <p className="text-sm text-ink-light mb-6">Enter your email and we'll send you an OTP to reset your password</p>
        {sent ? (
          <div>
            <div className="bg-success/10 rounded-2xl p-4 mb-4">
              <p className="font-semibold text-success">OTP sent to {email}</p>
              <p className="text-xs text-ink-light mt-1">Please check your inbox (demo: redirecting to OTP page)</p>
            </div>
            <Button fullWidth onClick={() => navigate('/otp')}>Enter OTP <ArrowRight className="h-4 w-4" /></Button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="input" />
            <Button type="submit" fullWidth size="lg">Send OTP</Button>
            <Link to="/login" className="block text-sm text-primary font-semibold hover:underline">Back to login</Link>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
