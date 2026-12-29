import { Check } from 'lucide-react';

export default function CircularCheckbox({ checked, onChange, label, disabled = false }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        onChange(!checked);
      }}
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-40 ${
        checked
          ? 'border-teal-400 bg-teal-500/25 text-white'
          : 'border-[#6B6B6B] bg-surface text-transparent hover:border-teal-400/70'
      }`}
    >
      <Check size={13} strokeWidth={3} className={checked ? 'opacity-100' : 'opacity-0'} />
    </button>
  );
}
