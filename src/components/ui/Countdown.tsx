import React from 'react';
import { useCountdown } from '@/hooks';

interface CountdownProps {
  targetTime: number;
  variant?: 'default' | 'solid' | 'minimal';
  showLabels?: boolean;
}

const pad = (n: number) => String(n).padStart(2, '0');

export const Countdown: React.FC<CountdownProps> = ({ targetTime, variant = 'default', showLabels }) => {
  const { days, hours, minutes, seconds } = useCountdown(targetTime);
  const units = [
    { value: pad(days), label: 'Days' },
    { value: pad(hours), label: 'Hrs' },
    { value: pad(minutes), label: 'Min' },
    { value: pad(seconds), label: 'Sec' },
  ];

  if (variant === 'minimal') {
    return (
      <div className="flex items-center gap-1 font-mono text-sm font-bold text-danger">
        <span>{pad(hours)}</span>:<span>{pad(minutes)}</span>:<span>{pad(seconds)}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {units.map((u, i) => (
        <React.Fragment key={u.label}>
          <div className={`flex flex-col items-center justify-center rounded-xl px-2 py-1 min-w-[44px] ${variant === 'solid' ? 'bg-danger text-white' : 'bg-white/15 text-white backdrop-blur border border-white/20'}`}>
            <span className="text-lg font-extrabold leading-none">{u.value}</span>
            {showLabels && <span className="text-[9px] uppercase tracking-wide opacity-90 mt-0.5">{u.label}</span>}
          </div>
          {i < units.length - 1 && <span className="text-white/60 font-bold">:</span>}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Countdown;
