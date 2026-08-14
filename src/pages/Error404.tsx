import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Home, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';

export const Error404: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="container-x py-24 max-w-lg mx-auto text-center">
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 150 }}>
<div className="flex justify-center mb-6">
          <motion.div animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-primary-800 flex items-center justify-center">
            <Compass className="h-12 w-12 text-white" />
          </motion.div>
        </div>
        <h1 className="text-6xl font-extrabold text-gradient font-display mb-2">404</h1>
        <h2 className="text-2xl font-extrabold text-ink font-display mb-3">Page Not Found</h2>
        <p className="text-ink-light mb-8">Oops! The page you're looking for has been moved, removed, or never existed.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button size="lg" onClick={() => navigate('/')}><Home className="h-5 w-5" /> Go Home</Button>
          <Button size="lg" variant="outline" onClick={() => navigate(-1)}><ArrowLeft className="h-5 w-5" /> Go Back</Button>
        </div>
      </motion.div>
    </div>
  );
};

export default Error404;
