import { useState } from 'react';
import { ChevronDown, FolderKanban } from 'lucide-react';
import { projectChecklistLabels } from '../data/projects';
import { getProjectItemKey, getProjectProgress } from '../utils/progress';
import CircularCheckbox from './CircularCheckbox';

function ProjectChecklist({ project, checklist, label, checks, onToggleCheck }) {
  const items = project[checklist] || [];

  return (
    <div className="mt-4">
      <h5 className="text-xs font-medium uppercase tracking-wide text-muted">{label}</h5>
      <div className="mt-2 space-y-2">
        {items.map((item, itemIndex) => {
          const key = getProjectItemKey(project.id, checklist, itemIndex);
          const checked = checks[key] === true;

          return (
            <div key={key} className="flex items-start gap-3">
              <div className="pt-0.5">
                <CircularCheckbox
                  checked={checked}
                  onChange={() => onToggleCheck(key)}
                  label={`Mark ${project.title} ${label.toLowerCase()} item ${itemIndex + 1} as ${checked ? 'incomplete' : 'completed'}`}
                />
              </div>
              <span className={`text-sm leading-6 ${checked ? 'text-muted line-through decoration-[#6B6B6B]' : 'text-[#C9C9C9]'}`}>{item}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Projects({ projects, projectChecks, onToggleProjectCheck }) {
  const [openProjectId, setOpenProjectId] = useState(null);

  return (
    <div className="mt-6">
      <h4 className="flex items-center gap-2 text-sm font-medium text-ink">
        <FolderKanban size={16} className="text-muted" />
        Advanced projects
      </h4>
      <p className="mt-1 text-xs text-muted">Project checklists are tracked separately from topic progress.</p>
      <div className="mt-3 border-t border-[#353535]">
        {projects.map((project) => {
          const progress = getProjectProgress(project, projectChecks);
          const open = openProjectId === project.id;

          return (
            <div key={project.id} className="border-b border-[#353535]">
              <button
                type="button"
                onClick={() => setOpenProjectId(open ? null : project.id)}
                aria-expanded={open}
                className="flex w-full items-start gap-3 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-ink">{project.title}</span>
                  <span className="mt-1 block text-xs text-muted">{progress.status} · {progress.completed}/{progress.total} checks</span>
                </span>
                <ChevronDown size={16} className={`mt-0.5 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
              </button>
              {open && (
                <div className="mb-4 rounded-md border border-[#353535] bg-[#262626] p-4">
                  <p className="text-sm leading-6 text-[#C9C9C9]">{project.description}</p>
                  <div className="mt-4">
                    <h5 className="text-xs font-medium uppercase tracking-wide text-muted">Learning objectives</h5>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-[#C9C9C9]">
                      {project.learningObjectives.map((objective) => <li key={objective}>{objective}</li>)}
                    </ul>
                  </div>
                  <div className="mt-4">
                    <h5 className="text-xs font-medium uppercase tracking-wide text-muted">Architecture</h5>
                    <p className="mt-2 text-sm leading-6 text-[#C9C9C9]">{project.architecture}</p>
                  </div>
                  {Object.entries(projectChecklistLabels).map(([checklist, label]) => (
                    <ProjectChecklist
                      key={checklist}
                      project={project}
                      checklist={checklist}
                      label={label}
                      checks={projectChecks}
                      onToggleCheck={onToggleProjectCheck}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
