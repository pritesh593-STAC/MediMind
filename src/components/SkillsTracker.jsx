import { Award } from 'lucide-react';
import { skillCategories, skillStatuses } from '../data/skills';
import CollapsibleSection from './CollapsibleSection';

export default function SkillsTracker({ skills, open, onToggle, onStatusChange }) {
  return (
    <CollapsibleSection id="skills-tracker-content" title="Skills Tracker" icon={Award} open={open} onToggle={onToggle}>
      <p className="mb-4 text-xs leading-5 text-muted">Set a manual status for each skill. These statuses are separate from topic completion.</p>
      <div className="overflow-hidden rounded-md border border-[#353535]">
        {skillCategories.map((skill, index) => (
          <div key={skill.id} className={`flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:justify-between ${index !== skillCategories.length - 1 ? 'border-b border-[#353535]' : ''}`}>
            <div>
              <p className="text-sm text-ink">{skill.name}</p>
              <p className="mt-0.5 text-xs text-muted">Related to module {skill.moduleNumber}</p>
            </div>
            <select
              value={skills[skill.id] || 'Not Started'}
              onChange={(event) => onStatusChange(skill.id, event.target.value)}
              aria-label={`${skill.name} status`}
              className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm text-ink outline-none focus:border-teal-400/60"
            >
              {skillStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>
        ))}
      </div>
    </CollapsibleSection>
  );
}
