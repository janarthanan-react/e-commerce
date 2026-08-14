import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useStore } from '@/contexts';

const icons = {
  success: <CheckCircle2 className="h-5 w-5 text-success" />,
  error: <XCircle className="h-5 w-5 text-danger" />,
  info: <Info className="h-5 w-5 text-accent" />,
  warning: <AlertTriangle className="h-5 w-5 text-warning" />,
};

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();
  return (
    <div className="fixed top-4 right-4 z-[200] flex flex-col gap-2 max-w-sm">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            className="glass-strong rounded-2xl shadow-lift p-4 flex items-start gap-3"
          >
            {icons[t.type]}
            <p className="text-sm text-ink flex-1">{t.message}</p>
            <button onClick={() => dismissToast(t.id)} className="text-ink-light hover:text-ink">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
