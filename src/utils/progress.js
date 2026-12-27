import { allTopics, roadmapModules, totalTopics } from '../data/roadmap';
import { projectChecklistLabels } from '../data/projects';

function toSet(values) {
  return new Set(Array.isArray(values) ? values : []);
}

export function getModuleProgress(module, completedTopics) {
  const completedIds = toSet(completedTopics);
  const completed = module.topics.filter((topic) => completedIds.has(topic.id)).length;
  const total = module.topics.length;

  return {
    completed,
    total,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}

export function getOverallProgress(completedTopics) {
  const completedIds = toSet(completedTopics);
  const completed = allTopics.filter((topic) => completedIds.has(topic.id)).length;

  return {
    completed,
    total: totalTopics,
    percent: totalTopics === 0 ? 0 : Math.round((completed / totalTopics) * 100),
  };
}

export function getFirstIncompleteTopic(completedTopics) {
  const completedIds = toSet(completedTopics);
  return allTopics.find((topic) => !completedIds.has(topic.id)) || null;
}

export function getCurrentModule(completedTopics) {
  const completedIds = toSet(completedTopics);
  const module = roadmapModules.find((item) =>
    item.topics.some((topic) => !completedIds.has(topic.id)),
  );

  return module || null;
}

export function getCompletedModuleCount(completedTopics) {
  return roadmapModules.filter((module) => {
    const progress = getModuleProgress(module, completedTopics);
    return progress.total > 0 && progress.completed === progress.total;
  }).length;
}

export function getProjectItemKey(projectId, checklist, itemIndex) {
  return `${projectId}::${checklist}::${itemIndex}`;
}

export function getProjectProgress(project, projectChecks) {
  const checks = projectChecks && typeof projectChecks === 'object' ? projectChecks : {};
  let completed = 0;
  let total = 0;

  for (const checklist of Object.keys(projectChecklistLabels)) {
    const items = project[checklist] || [];
    total += items.length;
    completed += items.filter((_, itemIndex) => {
      return checks[getProjectItemKey(project.id, checklist, itemIndex)] === true;
    }).length;
  }

  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const status = completed === 0
    ? 'Not started'
    : completed === total
      ? 'Completed'
      : 'In progress';

  return { completed, total, percent, status };
}
