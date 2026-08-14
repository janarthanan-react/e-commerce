import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff, Zap, Gift } from 'lucide-react';
import { useStore } from '@/contexts';
import Button from '@/components/ui/Button';
import Breadcrumb from '@/components/ui/Breadcrumb';

export const Register: React.FC = () => {
  const { login } = useStore();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email.includes('@') || password.length < 6) {
      alert('Please fill all fields correctly (password min 6 chars)');
      return;
    }
    login(email, name);
    navigate('/');
  };

  return (
    <div className="container-x py-10 max-w-md mx-auto">
      <Breadcrumb items={[{ label: 'Register' }]} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-8">
        <div className="flex items-center justify-center gap-2 mb-4">
<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-800 flex items-center justify-center"><Zap className="h-6 w-6 text-white fill-white" /></div>
          <span className="font-display text-2xl font-extrabold text-gradient">JANZO</span>
        </div>
        <div className="flex items-center gap-2 bg-success/10 rounded-2xl p-3 mb-6 justify-center">
          <Gift className="h-5 w-5 text-success" />
          <p className="text-sm font-semibold text-success">Get ₹100 Sign-up Bonus + 120 coins!</p>
        </div>
        <h1 className="text-2xl font-extrabold text-ink text-center font-display mb-6">Create your account</h1>
        <form onSubmit={submit} className="space-y-4">
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-light" />
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="input !pl-11" />
          </div>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-light" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="input !pl-11" />
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-light" />
            <input type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create password" className="input !pl-11 !pr-11" />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-light hover:text-ink">{showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button>
          </div>
          <label className="flex items-start gap-2 text-xs text-ink-light"><input type="checkbox" className="accent-primary mt-0.5" /> I agree to the <span className="text-primary">Terms</span> & <span className="text-primary">Privacy Policy</span></label>
          <Button type="submit" fullWidth size="lg">Create Account</Button>
        </form>
        <p className="text-sm text-center text-ink-light mt-4">
          Already have an account? <Link to="/login" className="text-primary font-semibold hover:underline">Login</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
