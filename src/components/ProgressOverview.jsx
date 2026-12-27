import { ArrowRight } from 'lucide-react';

export default function ProgressOverview({ overall, currentModule, completedModules, onContinue }) {
  const allCompleted = overall.completed === overall.total && overall.total > 0;

  return (
    <section aria-label="Overall progress" className="pt-8">
      <p className="text-sm text-muted">Overall Progress</p>
      <div className="mt-2 flex items-end justify-between gap-4">
        <p className="text-3xl font-semibold tracking-tight text-ink">{overall.percent}%</p>
        <button
          type="button"
          onClick={onContinue}
          disabled={allCompleted}
          className="inline-flex items-center gap-2 rounded-md border border-line bg-panel px-3 py-1.5 text-sm text-ink transition-colors hover:border-teal-400/60 hover:text-teal-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continue Learning
          <ArrowRight size={15} />
        </button>
      </div>
      <p className="mt-2 text-sm text-muted">
        {overall.completed} / {overall.total} topics completed
      </p>
      <div
        className="mt-4 h-1 overflow-hidden rounded-full bg-panel"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={overall.percent}
        aria-label="Overall learning progress"
      >
        <div
          className="h-full rounded-full bg-teal-400 transition-[width] duration-300"
          style={{ width: `${overall.percent}%` }}
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
        <span>{completedModules} / 12 modules completed</span>
        {currentModule ? (
          <span>Active module: {currentModule.number}. {currentModule.title}</span>
        ) : (
          <span>All modules completed</span>
        )}
      </div>
    </section>
  );
}
