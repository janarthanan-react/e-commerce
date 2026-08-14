import React from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#00C853', '#FFD600', '#2962FF', '#FF3D57', '#FFAB00', '#7C3AED'];

interface ConfettiPiece {
  id: number;
  x: number;
  delay: number;
  color: string;
  rotate: number;
  scale: number;
}

const pieces: ConfettiPiece[] = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: (i % 12) * 9 - 5,
  delay: (i % 8) * 0.08,
  color: COLORS[i % COLORS.length],
  rotate: (i * 37) % 360,
  scale: 0.6 + (i % 5) * 0.15,
}));

export const Confetti: React.FC<{ trigger: boolean }> = ({ trigger }) => {
  if (!trigger) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[300] overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -20, x: `${p.x}vw`, opacity: 1, scale: p.scale }}
          animate={{ y: '110vh', x: `${p.x + (p.id % 3) * 4}vw`, opacity: 0, rotate: p.rotate * 3 }}
          transition={{ duration: 2.2 + (p.id % 3) * 0.4, delay: p.delay, ease: 'easeIn' }}
          className="absolute top-0"
          style={{ width: 10, height: 16, backgroundColor: p.color, borderRadius: p.id % 2 ? '50%' : 2 }}
        />
      ))}
    </div>
  );
};

export default Confetti;
