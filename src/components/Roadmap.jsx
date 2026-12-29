import ModuleSection from './ModuleSection';

export default function Roadmap({
  modules, completedTopics, completedTasks, expandedModules, expandedTopics, notes, projectChecks,
  onToggleModule, onToggleTopic, onToggleTask, onToggleDetails, onNoteChange, onToggleProjectCheck,
}) {
  return (
    <div className="mt-6 border-t border-line" aria-label="Learning roadmap">
      {modules.map((module) => (
        <ModuleSection
          key={module.id}
          module={module}
          completedTopics={completedTopics}
          completedTasks={completedTasks}
          expanded={expandedModules.includes(module.id)}
          expandedTopics={expandedTopics}
          notes={notes}
          projectChecks={projectChecks}
          onToggle={() => onToggleModule(module.id)}
          onToggleTopic={onToggleTopic}
          onToggleTask={onToggleTask}
          onToggleDetails={onToggleDetails}
          onNoteChange={onNoteChange}
          onToggleProjectCheck={onToggleProjectCheck}
        />
      ))}
    </div>
  );
}
