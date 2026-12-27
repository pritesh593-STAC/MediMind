import { ChevronDown } from 'lucide-react';
import CircularCheckbox from './CircularCheckbox';
import TopicDetails from './TopicDetails';

export default function TopicItem({ topic, completed, expanded, note, onToggleComplete, onToggleDetails, onNoteChange }) {
  return (
    <div id={`topic-${topic.id}`} className="scroll-mt-24 border-b border-[#353535]">
      <div className="flex items-start gap-3 py-3">
        <div className="pt-0.5">
          <CircularCheckbox
            checked={completed}
            onChange={onToggleComplete}
            label={`Mark ${topic.title} as ${completed ? 'incomplete' : 'completed'}`}
          />
        </div>
        <button
          type="button"
          onClick={onToggleDetails}
          aria-expanded={expanded}
          className="flex min-w-0 flex-1 items-start justify-between gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70"
        >
          <span className={`text-sm leading-6 transition-colors duration-200 ${completed ? 'text-muted line-through decoration-[#6B6B6B]' : 'text-ink'}`}>
            {topic.title}
          </span>
          <ChevronDown size={15} className={`mt-1 shrink-0 text-muted transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {expanded && <TopicDetails topic={topic} note={note} onNoteChange={onNoteChange} />}
    </div>
  );
}
