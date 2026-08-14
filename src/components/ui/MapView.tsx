import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock } from 'lucide-react';

interface MapViewProps {
  lat?: number;
  lng?: number;
  label?: string;
  sublabel?: string;
  className?: string;
}

// Front-end interactive map placeholder centered on Palanganatham, Madurai.
// Renders a stylized street-map background with an animated location pin.
export const MapView: React.FC<MapViewProps> = ({
  label = 'Palanganatham, Madurai',
  sublabel = 'Tamil Nadu 625003',
  className = '',
}) => {
  return (
    <div className={`relative overflow-hidden rounded-3xl ${className}`} style={{ minHeight: 260 }}>
      {/* Stylized map background using mesh gradient + grid lines */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, rgba(0,200,83,0.18), transparent 60%), linear-gradient(#e8f5e9, #f1f8e9)',
        }}
      />
      {/* Road grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.9) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.9) 2px, transparent 2px)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Vertical "main road" */}
      <div className="absolute inset-y-0 left-1/2 w-3 bg-white/80 shadow-lg" />
      <div className="absolute inset-y-0 left-1/2 w-1 bg-amber-200/70" />

      {/* Animated pin */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full"
        animate={{ y: ['-32px', '-40px', '-32px'] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.15, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute left-1/2 top-full h-6 w-6 -translate-x-1/2 rounded-full bg-primary"
        />
        <div className="relative flex items-center justify-center">
          <div className="rounded-full bg-primary p-2.5 shadow-glow border-4 border-white">
            <MapPin className="h-5 w-5 text-white" />
          </div>
        </div>
      </motion.div>

      {/* Overlay card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute bottom-4 left-4 right-4 glass-strong rounded-2xl p-3 flex items-center gap-3"
      >
        <div className="rounded-xl bg-primary/10 p-2.5">
          <Navigation className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-ink">{label}</p>
          <p className="text-xs text-ink-light">{sublabel}</p>
        </div>
        <div className="flex items-center gap-1 text-xs font-semibold text-success bg-success/10 rounded-full px-2.5 py-1">
          <Clock className="h-3.5 w-3.5" /> 12 min
        </div>
      </motion.div>
    </div>
  );
};

export default MapView;
