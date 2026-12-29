import { ChevronDown } from 'lucide-react';

export default function CollapsibleSection({ id, title, icon: Icon, open, onToggle, children }) {
  return (
    <section className="mt-6 border-b border-line">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full items-center gap-3 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70"
      >
        <Icon size={17} className="shrink-0 text-muted" />
        <span className="flex-1 text-sm font-medium text-ink">{title}</span>
        <ChevronDown
          size={16}
          className={`text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div id={id} className="pb-5 pt-1">
          {children}
        </div>
      )}
    </section>
  );
}
