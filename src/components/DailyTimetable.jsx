import { useState } from 'react';
import { ArrowDown, ArrowUp, CalendarCheck, Plus, Trash2 } from 'lucide-react';
import CollapsibleSection from './CollapsibleSection';
import CircularCheckbox from './CircularCheckbox';

export default function DailyTimetable({ timetable, open, onToggle, onAddSession, onRenameSession, onDeleteSession, onMoveSession, onToggleSession }) {
  const [newSessionName, setNewSessionName] = useState('');
  const completedIds = new Set(timetable.completedSessionIds);

  function handleSubmit(event) {
    event.preventDefault();
    const name = newSessionName.trim();
    if (!name) return;
    onAddSession(name);
    setNewSessionName('');
  }

  return (
    <CollapsibleSection id="daily-timetable-content" title="Daily Learning Routine" icon={CalendarCheck} open={open} onToggle={onToggle}>
      <p className="mb-4 text-xs leading-5 text-muted">Daily checkmarks reset automatically on a new day and stay separate from roadmap progress.</p>
      <div className="space-y-2">
        {timetable.sessions.map((session, index) => {
          const completed = completedIds.has(session.id);
          return (
            <div key={session.id} className="flex items-center gap-2 rounded-md border border-[#353535] bg-[#262626] p-2">
              <CircularCheckbox
                checked={completed}
                onChange={() => onToggleSession(session.id)}
                label={`Mark ${session.name} as ${completed ? 'incomplete' : 'completed'} for today`}
              />
              <input
                value={session.name}
                onChange={(event) => onRenameSession(session.id, event.target.value)}
                aria-label={`Session name ${index + 1}`}
                className={`min-w-0 flex-1 bg-transparent px-1 text-sm outline-none ${completed ? 'text-muted line-through decoration-[#6B6B6B]' : 'text-ink'}`}
              />
              <div className="flex shrink-0 items-center">
                <button type="button" onClick={() => onMoveSession(session.id, -1)} disabled={index === 0} aria-label={`Move ${session.name} up`} className="rounded p-1.5 text-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70 disabled:cursor-not-allowed disabled:opacity-30">
                  <ArrowUp size={14} />
                </button>
                <button type="button" onClick={() => onMoveSession(session.id, 1)} disabled={index === timetable.sessions.length - 1} aria-label={`Move ${session.name} down`} className="rounded p-1.5 text-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70 disabled:cursor-not-allowed disabled:opacity-30">
                  <ArrowDown size={14} />
                </button>
                <button type="button" onClick={() => onDeleteSession(session.id)} aria-label={`Delete ${session.name}`} className="rounded p-1.5 text-muted transition-colors hover:text-red-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {timetable.sessions.length === 0 && <p className="rounded-md border border-[#353535] p-4 text-sm text-muted">No sessions yet. Add your first learning session below.</p>}
      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          value={newSessionName}
          onChange={(event) => setNewSessionName(event.target.value)}
          placeholder="Add a learning session"
          aria-label="New learning session"
          className="min-w-0 flex-1 rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink outline-none placeholder:text-muted focus:border-teal-400/60"
        />
        <button type="submit" disabled={!newSessionName.trim()} className="inline-flex items-center gap-1.5 rounded-md border border-line bg-panel px-3 py-2 text-sm text-ink transition-colors hover:border-teal-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70 disabled:cursor-not-allowed disabled:opacity-40">
          <Plus size={15} />
          Add
        </button>
      </form>
    </CollapsibleSection>
  );
}
