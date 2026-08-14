import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, TrendingUp, Clock } from 'lucide-react';
import { searchProducts, products } from '@/data/products';
import { trendingSearches } from '@/data/content';
import ProductGrid from '@/components/products/ProductGrid';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Chip from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui';

export const Search: React.FC = () => {
  const [params] = useSearchParams();
  const initialQuery = params.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [recent, setRecent] = useState<string[]>([]);

  const results = useMemo(() => (query ? searchProducts(query) : products.slice(0, 12)), [query]);

  const submit = (q: string) => {
    setQuery(q);
    if (q) setRecent((r) => [q, ...r.filter((x) => x !== q)].slice(0, 5));
  };

  return (
    <div className="container-x py-6">
      <Breadcrumb items={[{ label: 'Search' }]} />

      {/* Search input */}
      <div className="flex items-center rounded-2xl bg-gray-100 border-2 border-transparent focus-within:border-primary focus-within:bg-white transition-all max-w-2xl mb-6">
        <SearchIcon className="h-5 w-5 text-ink-light ml-4" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit(query)}
          placeholder="Search products, brands & more..."
          className="flex-1 bg-transparent px-3 py-3.5 text-sm outline-none"
          autoFocus
        />
      </div>

      {/* Suggestions */}
      {!query && (
        <div className="mb-6 space-y-4">
          <div>
            <p className="text-xs font-semibold text-ink-light mb-2 flex items-center gap-1"><TrendingUp className="h-3 w-3" /> Trending Searches</p>
            <div className="flex flex-wrap gap-2">
              {trendingSearches.map((t) => (
                <Chip key={t} onClick={() => submit(t)}>{t}</Chip>
              ))}
            </div>
          </div>
          {recent.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-ink-light mb-2 flex items-center gap-1"><Clock className="h-3 w-3" /> Recent Searches</p>
              <div className="flex flex-wrap gap-2">
                {recent.map((r, i) => (
                  <Chip key={i} onRemove={() => setRecent(recent.filter((x) => x !== r))} onClick={() => submit(r)}>{r}</Chip>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {query && (
        <>
          <p className="text-sm text-ink-light mb-4">Showing results for "<span className="font-semibold text-ink">{query}</span>" ({results.length})</p>
          {results.length > 0 ? (
            <ProductGrid products={results} />
          ) : (
            <EmptyState title="No results found" description={`We couldn't find anything matching "${query}". Try a different search term.`} />
          )}
        </>
      )}
    </div>
  );
};

export default Search;
