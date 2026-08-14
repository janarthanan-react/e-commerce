import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Coins, RotateCcw, Gift, Lock } from 'lucide-react';
import { useStore } from '@/contexts';
import { useDailyAttempts, useCountdown } from '@/hooks';
import Confetti from '@/components/ui/Confetti';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';

const Prizes = [
  { label: '50 Coins', amount: 50 },
  { label: '₹20 Coupon', amount: 20, type: 'coupon' },
  { label: '100 Coins', amount: 100 },
  { label: 'Free Delivery', amount: 49, type: 'coupon' },
  { label: 'Try Again!', amount: 0 },
];

export const ScratchCard: React.FC = () => {
  const { addCoins, applyCoupon, showToast } = useStore();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isScratching = useRef(false);
  const [scratched, setScratched] = useState(false);
  const [prize, setPrize] = useState<{ label: string; amount: number; type?: string } | null>(null);
  const [confetti, setConfetti] = useState(false);
  const [scratchProgress, setScratchProgress] = useState(0);
  const { remaining, locked, consume, resetAt } = useDailyAttempts('scratch-card', 3);
  const countdown = useCountdown(locked ? resetAt : Date.now());

  const reset = () => {
    setScratched(false);
    setPrize(null);
    setScratchProgress(0);
    // re-draw the scratch overlay on reset
    requestAnimationFrame(() => drawOverlay());
  };

  const drawOverlay = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#d1d5db');
    grad.addColorStop(0.5, '#9ca3af');
    grad.addColorStop(1, '#a1a1aa');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // subtle scratch pattern
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 8 + Math.random() * 20, 0, Math.PI * 2);
      ctx.fill();
    }
    // instruction label
    ctx.fillStyle = 'rgba(31,41,55,0.55)';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH TO', canvas.width / 2, canvas.height / 2 - 10);
    ctx.fillText('REVEAL ✨', canvas.width / 2, canvas.height / 2 + 16);
  };

  useEffect(() => {
    drawOverlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getPos = (e: React.PointerEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

const scratch = (e: React.PointerEvent) => {
    if (scratched || locked) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const pos = getPos(e);
    if (!canvas || !ctx || !pos) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2);
    ctx.fill();
    checkProgress();
  };

  const checkScratch = (e: React.PointerEvent) => {
    if (scratched || locked) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const pos = getPos(e);
    if (!canvas || !ctx || !pos) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2);
    ctx.fill();
    checkProgress();
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const total = canvas.width * canvas.height;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] === 0) cleared++;
    }
    const pct = (cleared / total) * 100;
    setScratchProgress(pct);
    if (pct > 45 && !scratched) reveal();
  };

  const reveal = () => {
    if (locked) return;
    consume();
    setScratched(true);
    const idx = Math.floor(Math.random() * Prizes.length);
    const p = Prizes[idx];
    setPrize(p);
    if (p.amount > 0) {
      setConfetti(true);
      if (p.type === 'coupon') {
        applyCoupon(p.label === 'Free Delivery' ? 'FREESHIP' : 'DAILY50');
        showToast(`You won: ${p.label}! 🎉`);
      } else {
        addCoins(p.amount, 'Scratch card prize');
        showToast(`You won: ${p.label}! 🎉`);
      }
      setTimeout(() => setConfetti(false), 2000);
    } else {
      showToast('Better luck next time!', 'info');
    }
  };

  return (
    <div className="container-x py-6 max-w-lg mx-auto">
      <Confetti trigger={confetti} />
      <Breadcrumb items={[{ label: 'Scratch Card' }]} />
      <PageHeader title="Scratch & Win" subtitle="Daily scratch cards with instant prizes" icon={<Sparkles className="h-6 w-6" />} gradient="from-pink-500 to-rose-700" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-8 text-center"
      >
        <div className="relative w-64 h-40 mx-auto rounded-2xl overflow-hidden bg-gradient-to-br from-secondary to-amber-500 flex items-center justify-center select-none">
          {/* Prize content (revealed underneath) */}
          <div className="text-center z-10">
            <Sparkles className="h-8 w-8 text-white mx-auto mb-2" />
            <p className="text-white font-bold font-display">
              {scratched && prize ? (prize.amount > 0 ? prize.label : 'Try Again!') : 'Your Prize'}
            </p>
            <p className="text-white/80 text-xs">{scratched && prize && prize.amount > 0 ? 'added to your rewards' : 'Scratch to reveal'}</p>
          </div>
          {/* Scratch canvas overlay */}
          <canvas
            ref={canvasRef}
            width={256}
            height={160}
            onPointerDown={(e) => { isScratching.current = true; scratch(e); }}
            onPointerMove={(e) => { if (isScratching.current) checkScratch(e); }}
            onPointerUp={() => { isScratching.current = false; }}
            onPointerLeave={() => { isScratching.current = false; }}
            className="absolute inset-0 z-20 cursor-pointer touch-none"
            style={{ display: scratched ? 'none' : 'block' }}
          />
        </div>

{/* Progress / hint */}
        <div className="mt-4">
          {locked ? (
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-amber-700">
              <Lock className="h-4 w-4 shrink-0" />
              <p className="text-sm font-semibold">
                You've used all 3 attempts. Try again in: {String(countdown.hours).padStart(2, '0')}:{String(countdown.minutes).padStart(2, '0')}:{String(countdown.seconds).padStart(2, '0')}
              </p>
            </div>
          ) : (
            <>
              <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-pink-500 to-rose-600"
                  animate={{ width: `${Math.min(100, scratchProgress)}%` }}
                  transition={{ duration: 0.2 }}
                />
              </div>
              <p className="text-xs text-ink-light mt-2">
                {scratched ? 'Card revealed!' : `Scratch the card (${Math.min(100, Math.round(scratchProgress))}%)`}
              </p>
              <p className="text-xs text-ink-light mt-1">You have {remaining} of 3 attempts left today · Resets after 24 hours</p>
            </>
          )}
        </div>

        <AnimatePresence mode="wait">
          {scratched && prize && (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="mt-6">
              {prize.amount > 0 ? (
                <div className="inline-flex items-center gap-3 bg-success/10 rounded-2xl px-6 py-4">
                  <Coins className="h-8 w-8 text-success" />
                  <div className="text-left">
                    <p className="text-2xl font-extrabold text-success">{prize.label}</p>
                    <p className="text-xs text-ink-light">added to your rewards</p>
                  </div>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 bg-gray-100 rounded-2xl px-6 py-4 text-ink-light">
                  <Gift className="h-6 w-6" /> Try again tomorrow!
                </div>
              )}
              <Button className="mt-4" onClick={reset}><RotateCcw className="h-4 w-4" /> Play Again</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ScratchCard;
