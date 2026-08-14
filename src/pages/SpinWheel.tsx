import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles, Trophy, Lock } from 'lucide-react';
import { useStore } from '@/contexts';
import { useDailyAttempts, useCountdown } from '@/hooks';
import Confetti from '@/components/ui/Confetti';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';

const segments = ['200', '50', '100', '20', '150', '30', '500', '75'];

const WHEEL_COLORS = ['#00C853', '#FF3D57', '#2962FF', '#FFD600', '#7C3AED', '#0EA5E9', '#FFAB00', '#EC4899'];

export const SpinWheel: React.FC = () => {
  const { addCoins, applyCoupon, showToast } = useStore();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [confetti, setConfetti] = useState(false);
const { remaining, locked, consume, resetAt } = useDailyAttempts('spin-wheel', 3);
  const countdown = useCountdown(locked ? resetAt : Date.now());

  const spin = () => {
    if (spinning || locked) {
      if (locked) showToast('You have used all your spins. Try again after 24 hours!', 'warning');
      return;
    }
    consume();
    setSpinning(true);
    setResult(null);
    const extra = Math.floor(Math.random() * 360 * 5);
    const newRotation = rotation + 360 * 6 + extra;
    setRotation(newRotation);
    setTimeout(() => {
      const idx = Math.floor(((360 - (newRotation % 360)) / (360 / segments.length)) % segments.length);
      const prize = segments[idx];
      setResult(prize);
      if (prize === 'Free Ship') {
        applyCoupon('FREESHIP');
        showToast('You won: Free Delivery! 🚚');
      } else if (prize !== '0') {
        addCoins(parseInt(prize), 'Spin wheel prize');
        showToast(`You won ${prize} coins! 🎉`);
      }
      setConfetti(true);
      setSpinning(false);
      setTimeout(() => setConfetti(false), 2000);
    }, 4500);
  };

  return (
    <div className="container-x py-6 max-w-xl mx-auto text-center">
      <Confetti trigger={confetti} />
      <Breadcrumb items={[{ label: 'Spin Wheel' }]} />
      <PageHeader title="Spin & Win" subtitle="Daily free spins for reward coins" icon={<Trophy className="h-6 w-6" />} gradient="from-accent to-indigo-700" />

      <div className="card p-8">
        <div className="relative inline-block">
          {/* Wheel */}
          <div className="relative w-72 h-72 md:w-80 md:h-80 relative">
            {/* pointer */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[14px] border-r-[14px] border-t-[28px] border-l-transparent border-r-transparent border-t-red-600 drop-shadow" />
<motion.div
              className="w-full h-full rounded-full relative overflow-hidden border-8 border-ink shadow-2xl"
              animate={{ rotate: rotation }}
              transition={{ duration: 4.5, ease: [0.17, 0.67, 0.12, 0.99] }}
            >
              {/* SVG wheel with solid wedges */}
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
                {segments.map((s, i) => {
                  const segmentAngle = 360 / segments.length;
                  const startAngle = segmentAngle * i;
                  const midAngle = startAngle + segmentAngle / 2;
                  const startRad = ((startAngle - 90) * Math.PI) / 180;
                  const endRad = ((startAngle + segmentAngle - 90) * Math.PI) / 180;
                  const x1 = 50 + 50 * Math.cos(startRad);
                  const y1 = 50 + 50 * Math.sin(startRad);
                  const x2 = 50 + 50 * Math.cos(endRad);
                  const y2 = 50 + 50 * Math.sin(endRad);
                  const largeArc = segmentAngle > 180 ? 1 : 0;
                  // label position at center of wedge
                  const midRad = ((midAngle - 90) * Math.PI) / 180;
                  const lx = 50 + 34 * Math.cos(midRad);
                  const ly = 50 + 34 * Math.sin(midRad);
                  const isDark = ['#FFD600', '#FFAB00', '#0EA5E9'].includes(WHEEL_COLORS[i]);
                  return (
                    <g key={i}>
                      <path
                        d={`M50 50 L${x1} ${y1} A50 50 0 ${largeArc} 1 ${x2} ${y2} Z`}
                        fill={WHEEL_COLORS[i]}
                        stroke="#ffffff"
                        strokeWidth="0.6"
                      />
                      <circle cx={lx} cy={ly} r="8.5" fill="rgba(255,255,255,0.35)" stroke="rgba(255,255,255,0.6)" strokeWidth="0.5" />
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="9"
                        fontWeight="800"
                        fill={isDark ? '#1f2937' : '#ffffff'}
                        style={{ userSelect: 'none' }}
                      >
                        {s}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <div className="absolute inset-6 rounded-full bg-white flex items-center justify-center shadow-inner">
                <div>
                  <Sparkles className="h-8 w-8 text-primary mx-auto animate-pulse-soft" />
                  <p className="text-xs font-bold text-ink">SPIN</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

<Button size="xl" variant="gradient" className="mt-8" onClick={spin} disabled={spinning || locked} loading={spinning}>
          {spinning ? 'Spinning...' : locked ? (
            <span className="inline-flex items-center gap-2"><Lock className="h-4 w-4" /> Locked</span>
          ) : 'Spin Now'}
        </Button>

        {result && !spinning && !locked && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="mt-6 inline-flex items-center gap-2 bg-success/10 rounded-2xl px-6 py-4">
            <Gift className="h-6 w-6 text-success" />
            <p className="font-bold text-ink">You won: <span className="text-success">{result} {result === 'Free Ship' ? '' : 'coins'}</span>!</p>
          </motion.div>
        )}

        {locked ? (
          <div className="mt-4 inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-amber-700">
            <Lock className="h-4 w-4 shrink-0" />
            <p className="text-sm font-semibold">
              You've used all 3 spins. Try again in: {String(countdown.hours).padStart(2, '0')}:{String(countdown.minutes).padStart(2, '0')}:{String(countdown.seconds).padStart(2, '0')}
            </p>
          </div>
        ) : (
          <p className="text-xs text-ink-light mt-4">You have {remaining} of 3 spins left today · Resets after 24 hours</p>
        )}
      </div>
    </div>
  );
};

export default SpinWheel;
