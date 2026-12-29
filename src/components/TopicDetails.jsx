import { BookOpen, ExternalLink, FlaskConical, Lightbulb, NotebookPen, Target } from 'lucide-react';

function DetailBlock({ icon: Icon, title, children }) {
  return (
    <div className="mt-4">
      <h4 className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted">
        <Icon size={14} />
        {title}
      </h4>
      <div className="mt-2 text-sm leading-6 text-[#C9C9C9]">{children}</div>
    </div>
  );
}

export default function TopicDetails({ topic, note, onNoteChange }) {
  return (
    <div className="mb-4 ml-8 rounded-md border border-[#353535] bg-[#262626] p-4">
      <DetailBlock icon={BookOpen} title="Simple explanation"><p>{topic.explanation}</p></DetailBlock>
      <DetailBlock icon={Lightbulb} title="Why it matters"><p>{topic.whyItMatters}</p></DetailBlock>
      <DetailBlock icon={Target} title="Learning objectives">
        <ul className="list-disc space-y-1 pl-5">
          {topic.objectives.map((objective) => <li key={objective}>{objective}</li>)}
        </ul>
      </DetailBlock>
      <DetailBlock icon={Lightbulb} title="Practical example"><p>{topic.example}</p></DetailBlock>
      <DetailBlock icon={FlaskConical} title="Hands-on exercise"><p>{topic.exercise}</p></DetailBlock>
      <DetailBlock icon={BookOpen} title="Recommended documentation">
        <ul className="space-y-1.5">
          {topic.documentation.map((document) => (
            <li key={document.url}>
              <a href={document.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-teal-300 transition-colors hover:text-teal-200">
                {document.label}
                <ExternalLink size={12} />
              </a>
            </li>
          ))}
        </ul>
      </DetailBlock>
      <DetailBlock icon={NotebookPen} title="Personal notes">
        <textarea
          value={note}
          onChange={(event) => onNoteChange(topic.id, event.target.value)}
          aria-label={`Personal notes for ${topic.title}`}
          placeholder="Write your own notes..."
          rows={3}
          className="w-full resize-y rounded-md border border-line bg-surface p-3 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-teal-400/60"
        />
        <p className="mt-1.5 text-xs text-muted">Notes save automatically in this browser.</p>
      </DetailBlock>
    </div>
  );
}
