import { useRef } from 'react';
import { Database, Download, RotateCcw, Upload } from 'lucide-react';
import CollapsibleSection from './CollapsibleSection';

export default function DataManager({ open, onToggle, onExport, onImport, onReset, message }) {
  const fileInputRef = useRef(null);

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) await onImport(file);
  }

  return (
    <CollapsibleSection id="data-manager-content" title="Data & Backup" icon={Database} open={open} onToggle={onToggle}>
      <p className="text-xs leading-5 text-muted">Your progress is stored only in this browser. Export a JSON backup before clearing browser data.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={onExport} className="inline-flex items-center gap-2 rounded-md border border-line bg-panel px-3 py-2 text-sm text-ink transition-colors hover:border-teal-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70">
          <Download size={15} />
          Export JSON
        </button>
        <button type="button" onClick={() => fileInputRef.current?.click()} className="inline-flex items-center gap-2 rounded-md border border-line bg-panel px-3 py-2 text-sm text-ink transition-colors hover:border-teal-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70">
          <Upload size={15} />
          Import JSON
        </button>
        <input ref={fileInputRef} type="file" accept="application/json,.json" onChange={handleFileChange} className="hidden" aria-label="Import progress JSON file" />
        <button type="button" onClick={onReset} className="inline-flex items-center gap-2 rounded-md border border-[#5A3535] bg-[#2B2424] px-3 py-2 text-sm text-[#E7B4B4] transition-colors hover:border-red-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70">
          <RotateCcw size={15} />
          Reset progress
        </button>
      </div>
      {message && <p className="mt-3 text-xs text-teal-300" role="status">{message}</p>}
    </CollapsibleSection>
  );
}
