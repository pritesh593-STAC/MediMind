import { describe, expect, it } from 'vitest';
import { allTopics, roadmapModules, totalTopics } from '../data/roadmap';
import { projectChecklistLabels } from '../data/projects';
import { getFirstIncompleteTopic, getModuleProgress, getOverallProgress, getProjectItemKey, getProjectProgress } from './progress';

describe('roadmap progress', () => {
  it('contains 12 modules with unique topic IDs', () => {
    const ids = allTopics.map((topic) => topic.id);

    expect(roadmapModules).toHaveLength(12);
    expect(totalTopics).toBe(allTopics.length);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('calculates overall and module progress from completed topic IDs', () => {
    const firstTopic = allTopics[0];
    const overall = getOverallProgress([firstTopic.id]);
    const moduleProgress = getModuleProgress(roadmapModules[0], [firstTopic.id]);

    expect(overall.completed).toBe(1);
    expect(overall.total).toBe(totalTopics);
    expect(moduleProgress.completed).toBe(1);
    expect(moduleProgress.total).toBe(roadmapModules[0].topics.length);
  });

  it('ignores stale IDs and finds the first incomplete topic', () => {
    const firstTopic = allTopics[0];
    const secondTopic = allTopics[1];

    expect(getFirstIncompleteTopic(['stale-id', firstTopic.id])).toEqual(secondTopic);
    expect(getFirstIncompleteTopic(allTopics.map((topic) => topic.id))).toBeNull();
  });

  it('derives project status from its own checklist', () => {
    const project = roadmapModules[11].projects[0];
    const firstKey = getProjectItemKey(project.id, 'features', 0);

    expect(getProjectProgress(project, {}).status).toBe('Not started');
    expect(getProjectProgress(project, { [firstKey]: true }).status).toBe('In progress');

    const allChecks = {};
    for (const checklist of Object.keys(projectChecklistLabels)) {
      project[checklist].forEach((_, itemIndex) => {
        allChecks[getProjectItemKey(project.id, checklist, itemIndex)] = true;
      });
    }

    expect(getProjectProgress(project, allChecks).status).toBe('Completed');
  });
});
