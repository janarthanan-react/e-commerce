import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mic, X, TrendingUp, Clock, Zap } from 'lucide-react';
import { searchProducts } from '@/data/products';
import { trendingSearches } from '@/data/content';
import { useDebounce } from '@/hooks';
import { useStore } from '@/contexts';
import ProductImage from '@/components/products/ProductImage';

export const SearchBar: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const debounced = useDebounce(query, 250);
  const { showToast } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);

  const results = debounced ? searchProducts(debounced) : [];
  const showSuggestions = open && (query.length > 0 || recent.length > 0);

  const submit = (q: string) => {
    const term = q || query;
    if (!term.trim()) return;
    setRecent((r) => [term, ...r.filter((x) => x !== term)].slice(0, 5));
    setOpen(false);
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  const handleMic = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.lang = 'en-IN';
      rec.start();
      rec.onresult = (e: any) => {
        const transcript = e.results[0][0].transcript;
        setQuery(transcript);
        submit(transcript);
      };
      rec.onerror = () => showToast('Voice search not supported', 'warning');
    } else {
      showToast('Voice search not supported in this browser', 'warning');
    }
  };

  return (
    <div className="relative">
      <div className="flex items-center rounded-2xl bg-gray-100 border-2 border-transparent focus-within:border-primary focus-within:bg-white transition-all duration-300">
        <Search className="h-5 w-5 text-ink-light ml-3 shrink-0" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 200)}
          onKeyDown={(e) => e.key === 'Enter' && submit('')}
          placeholder="Search for products, brands & more..."
          className="flex-1 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-gray-400"
        />
        {query && (
          <button onClick={() => { setQuery(''); inputRef.current?.focus(); }} className="p-1.5 hover:bg-gray-200 rounded-full mr-1">
            <X className="h-4 w-4 text-ink-light" />
          </button>
        )}
<button
          onClick={handleMic}
          title="Search by voice"
          aria-label="Search by voice"
          className="relative p-2 mr-1.5 rounded-full transition-colors group"
        >
          <span className="absolute inset-0 rounded-full bg-primary/20 animate-ring-pulse pointer-events-none" />
          <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
            <Mic className="h-4 w-4" />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-lift border border-line/60 overflow-hidden z-50"
          >
            {/* Trending & recent */}
            {(recent.length > 0 || !query) && (
              <div className="p-3 border-b border-line/50">
                {recent.length > 0 && (
                  <div className="mb-2">
                    <p className="text-xs font-semibold text-ink-light mb-2 flex items-center gap-1"><Clock className="h-3 w-3" /> Recent</p>
                    <div className="flex flex-wrap gap-2">
                      {recent.map((r) => (
                        <button key={r} onMouseDown={() => submit(r)} className="chip">
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <p className="text-xs font-semibold text-ink-light mb-2 flex items-center gap-1"><TrendingUp className="h-3 w-3" /> Trending</p>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.map((t) => (
                    <button key={t} onMouseDown={() => { setQuery(t); submit(t); }} className="chip hover:border-accent hover:text-accent">
                      <TrendingUp className="h-3 w-3 text-accent" /> {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Live results */}
            {query && results.length > 0 && (
              <div className="max-h-72 overflow-y-auto">
                {results.slice(0, 6).map((p) => (
                  <button
                    key={p.id}
                    onMouseDown={(e) => { e.preventDefault(); setOpen(false); navigate(`/product/${p.id}`); }}
                    className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gray-50 overflow-hidden shrink-0">
                      <ProductImage src={p.imageUrl} alt={p.name} className="h-full w-full" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-ink">{p.name}</p>
                      <p className="text-xs text-ink-light">{p.brand} · {p.category.replace(/-/g, ' ')}</p>
                    </div>
                    <span className="text-sm font-bold text-primary">₹{p.price}</span>
                  </button>
                ))}
              </div>
            )}

            {query && results.length === 0 && (
              <div className="p-6 text-center text-sm text-ink-light">
                No results for "<span className="font-semibold text-ink">{query}</span>"
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;
