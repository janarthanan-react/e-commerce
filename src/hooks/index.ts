import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/** Read/write a value persisted in localStorage. */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore */
    }
  }, [key, value]);

  return [value, setValue] as const;
}

/** Countdown to a target Date, returns { days, hours, minutes, seconds }. */
export function useCountdown(targetTime: number) {
  const calc = useCallback(() => {
    const diff = Math.max(0, targetTime - Date.now());
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
      diff,
    };
  }, [targetTime]);

  const [time, setTime] = useState(calc);

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, [calc]);

  return time;
}

/** Debounce a fast-changing value. */
export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

/** Scroll to top on route change (call with location.pathname). */
export function useScrollToTop(pathname?: string) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
}

/** Track scroll Y position and whether scrolled past a threshold. */
export function useScroll(threshold = 40) {
  const [scrollY, setScrollY] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        setScrollY(y);
        setScrolled(y > threshold);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [threshold]);

  return { scrollY, scrolled };
}

/** True once the element is visible in the viewport. */
export function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        obs.disconnect();
      }
    }, options);
    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);

  return { ref, inView };
}

/** Simple animation frame based counter from 0 -> target. */
export function useCountUp(target: number, duration = 1200, run = true) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    let frame: number;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, run]);
  return value;
}

/** Lock body scroll when a modal/drawer is open. */
export function useLockBodyScroll(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const originalOverflow = document.body.style.overflow;
    const originalOverflowX = document.body.style.overflowX;
    document.body.style.overflow = 'hidden';
    document.body.style.overflowX = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.overflowX = originalOverflowX;
    };
  }, [active]);
}

/** Detect whether viewport is mobile (< 768px). */
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return isMobile;
}

/** Magnetic hover effect for buttons (returns transform values). */
export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const ref = useRef<T | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * strength;
      const y = (e.clientY - rect.top - rect.height / 2) * strength;
      setPos({ x, y });
    },
    [strength]
  );

  const onMouseLeave = useCallback(() => setPos({ x: 0, y: 0 }), []);

  const transform = useMemo(() => `translate(${pos.x}px, ${pos.y}px)`, [pos]);

  return { ref, transform, onMouseMove, onMouseLeave };
}

export const HOT_KEYS = useLocalStorage;

export const emptyFn = () => {};

/** Manages a per-game daily attempt limit (default 3), resetting after 24 hours. */
export function useDailyAttempts(key: string, maxAttempts = 3) {
  const storageKey = `janzo_attempts_${key}`;
  const [state, setState] = useState<{ count: number; resetAt: number }>(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as { count: number; resetAt: number };
        // If the 24h window has passed, reset
        if (parsed.resetAt <= Date.now()) {
          return { count: 0, resetAt: Date.now() + 24 * 3600000 };
        }
        return parsed;
      }
    } catch {
      /* ignore */
    }
    return { count: 0, resetAt: Date.now() + 24 * 3600000 };
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [storageKey, state]);

  const remaining = Math.max(0, maxAttempts - state.count);
  const locked = remaining <= 0;

  const consume = useCallback(() => {
    setState((s) => {
      if (s.count >= maxAttempts) return s;
      return { count: s.count + 1, resetAt: s.resetAt };
    });
  }, [maxAttempts]);

  const reset = useCallback(() => {
    setState({ count: 0, resetAt: Date.now() + 24 * 3600000 });
  }, []);

  return { remaining, locked, consume, reset, resetAt: state.resetAt };
}

