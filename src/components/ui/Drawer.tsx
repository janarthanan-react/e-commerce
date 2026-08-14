import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useLockBodyScroll } from '@/hooks';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  side?: 'left' | 'right' | 'bottom';
  size?: 'sm' | 'md' | 'lg' | 'full';
}

const sideStyles = {
  left: { container: 'inset-y-0 left-0', initial: { x: '-100%' }, animate: { x: 0 }, exit: { x: '-100%' } },
  right: { container: 'inset-y-0 right-0', initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } },
  bottom: { container: 'inset-x-0 bottom-0', initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' } },
};

const widths = { sm: 'w-80', md: 'w-96', lg: 'w-[28rem]', full: 'w-full sm:w-[28rem]' };

export const Drawer: React.FC<DrawerProps> = ({ open, onClose, title, children, side = 'right', size = 'md' }) => {
  useLockBodyScroll(open);
  const style = sideStyles[side];

  const mobileDrawerClasses = side === 'right'
    ? 'fixed top-0 right-0 h-full w-full max-w-[420px] z-50 bg-white shadow-2xl box-border'
    : side === 'left'
      ? 'fixed top-0 left-0 h-full w-full max-w-[420px] z-50 bg-white shadow-2xl box-border'
      : 'fixed inset-x-0 bottom-0 z-50 bg-white shadow-2xl box-border';

  const desktopDrawerClasses = side === 'bottom'
    ? 'absolute inset-x-0 bottom-0 max-h-[85vh] rounded-t-3xl'
    : 'absolute inset-y-0 right-0 h-full';

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90]">
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            initial={style.initial}
            animate={style.animate}
            exit={style.exit}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className={`${mobileDrawerClasses} md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[28rem] md:max-w-none md:shadow-lift ${side === 'bottom' ? 'md:max-h-[85vh] md:rounded-t-3xl' : ''} ${desktopDrawerClasses} bg-white flex flex-col`}
          >
            {(title) && (
              <div className="flex items-center justify-between px-5 py-4 border-b border-line/60">
                <h3 className="font-bold text-ink">{title}</h3>
                <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
                  <X className="h-5 w-5 text-ink-light" />
                </button>
              </div>
            )}
            <div className="flex-1 overflow-y-auto overflow-x-hidden">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Drawer;
