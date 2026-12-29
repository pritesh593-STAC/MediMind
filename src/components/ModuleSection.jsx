import { ChevronDown, ExternalLink, ListChecks } from 'lucide-react';
import { getModuleProgress } from '../utils/progress';
import CircularCheckbox from './CircularCheckbox';
import TopicItem from './TopicItem';
import Projects from './Projects';

export default function ModuleSection({
  module, completedTopics, completedTasks, expanded, expandedTopics, notes, projectChecks,
  onToggle, onToggleTopic, onToggleTask, onToggleDetails, onNoteChange, onToggleProjectCheck,
}) {
  const progress = getModuleProgress(module, completedTopics);
  const completedTaskIds = new Set(completedTasks);

  return (
    <section className="border-b border-line">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={`module-${module.id}-content`}
        className="flex w-full items-center gap-3 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70"
      >
        <span className="w-6 shrink-0 text-sm text-muted">{module.number}.</span>
        <span className="min-w-0 flex-1 text-sm font-medium text-ink sm:text-base">{module.title}</span>
        <span className="shrink-0 text-xs text-muted">{progress.completed}/{progress.total} · {progress.percent}%</span>
        <ChevronDown size={16} className={`shrink-0 text-muted transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
      </button>
      {expanded && (
        <div id={`module-${module.id}-content`} className="pb-5">
          <p className="max-w-2xl text-sm leading-6 text-muted">{module.overview}</p>
          <div className="mt-3">
            {module.topics.map((topic) => (
              <TopicItem
                key={topic.id}
                topic={topic}
                completed={completedTopics.includes(topic.id)}
                expanded={expandedTopics.includes(topic.id)}
                note={notes[topic.id] || ''}
                onToggleComplete={() => onToggleTopic(topic.id)}
                onToggleDetails={() => onToggleDetails(topic.id)}
                onNoteChange={onNoteChange}
              />
            ))}
          </div>
          {module.practicalTasks.length > 0 && (
            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-sm font-medium text-ink">
                <ListChecks size={16} className="text-muted" />
                Practical tasks
              </h4>
              <p className="mt-1 text-xs text-muted">Tracked separately from topic progress.</p>
              <div className="mt-3 border-t border-[#353535]">
                {module.practicalTasks.map((task) => {
                  const completed = completedTaskIds.has(task.id);
                  return (
                    <div key={task.id} id={`task-${task.id}`} className="flex scroll-mt-24 items-start gap-3 border-b border-[#353535] py-3">
                      <div className="pt-0.5">
                        <CircularCheckbox
                          checked={completed}
                          onChange={() => onToggleTask(task.id)}
                          label={`Mark ${task.title} as ${completed ? 'incomplete' : 'completed'}`}
                        />
                      </div>
                      <span className={`text-sm leading-6 ${completed ? 'text-muted line-through decoration-[#6B6B6B]' : 'text-[#C9C9C9]'}`}>{task.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-ink">Recommended documentation</h4>
            <ul className="mt-2 space-y-2">
              {module.documentation.map((document) => (
                <li key={document.url}>
                  <a href={document.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-teal-300 transition-colors hover:text-teal-200">
                    {document.label}
                    <ExternalLink size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {module.projects && <Projects projects={module.projects} projectChecks={projectChecks} onToggleProjectCheck={onToggleProjectCheck} />}
        </div>
      )}
    </section>
  );
}
