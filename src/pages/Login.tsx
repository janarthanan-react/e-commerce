import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Zap } from 'lucide-react';
import { useStore } from '@/contexts';
import Button from '@/components/ui/Button';
import Breadcrumb from '@/components/ui/Breadcrumb';

export const Login: React.FC = () => {
  const { login } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) { alert('Please enter a valid email'); return; }
    login(email);
    navigate('/');
  };

  return (
    <div className="container-x py-10 max-w-md mx-auto">
      <Breadcrumb items={[{ label: 'Login' }]} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-8">
        <div className="flex items-center gap-2 mb-6 justify-center">
<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-800 flex items-center justify-center"><Zap className="h-6 w-6 text-white fill-white" /></div>
          <span className="font-display text-2xl font-extrabold text-gradient">JANZO</span>
        </div>
        <h1 className="text-2xl font-extrabold text-ink text-center font-display mb-1">Welcome back!</h1>
        <p className="text-sm text-ink-light text-center mb-6">Login to continue shopping</p>
        <form onSubmit={submit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-light" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="input !pl-11" />
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-light" />
            <input type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="input !pl-11 !pr-11" />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-light hover:text-ink">
              {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-ink-light"><input type="checkbox" className="accent-primary" /> Remember me</label>
            <Link to="/forgot-password" className="text-primary hover:underline font-semibold">Forgot password?</Link>
          </div>
          <Button type="submit" fullWidth size="lg">Login</Button>
        </form>
        <p className="text-sm text-center text-ink-light mt-4">
          New to JANZO? <Link to="/register" className="text-primary font-semibold hover:underline">Create account</Link>
        </p>
        <div className="relative my-6"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-line/60" /></div><div className="relative flex justify-center text-xs text-ink-light bg-white px-3">or continue with</div></div>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline">Google</Button>
          <Button variant="outline">Apple</Button>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
