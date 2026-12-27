import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchPopup({ open, onClose, items, onSelect }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    setQuery('');
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 0);
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keyDown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keyDown', handleKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];

    return items
      .filter((item) => {
        return item.title.toLowerCase().includes(normalized)
          || item.moduleTitle.toLowerCase().includes(normalized);
      })
      .slice(0, 12);
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search learning topics"
        onKeyDown={(event) => {
          if (event.key === 'Escape') onClose();
        }}
        className="w-full max-w-lg overflow-hidden rounded-lg border border-line bg-panel shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search size={17} className="shrink-0 text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topics and practical tasks"
            aria-label="Search topics and practical tasks"
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded p-1 text-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70"
          >
            <X size={16} />
          </button>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {!query.trim() && (
            <p className="px-3 py-4 text-sm text-muted">Search all roadmap topics and practical tasks.</p>
          )}
          {query.trim() && results.length === 0 && (
            <p className="px-3 py-4 text-sm text-muted">No matching topics found.</p>
          )}
          {results.map((item) => (
            <button
              key={`${item.kind}-${item.id}`}
              type="button"
              onClick={() => onSelect(item)}
              className="flex w-full items-start gap-3 rounded-md px-3 py-2.5 text-left transition-colors hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-ink">{item.title}</span>
                <span className="mt-0.5 block text-xs text-muted">
                  Module {item.moduleNumber}. {item.moduleTitle} · {item.kind === 'task' ? 'Practical task' : 'Topic'}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
