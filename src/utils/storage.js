import { skillCategories, skillStatuses } from '../data/skills';
import { getLocalDateKey } from './date';

export const STORAGE_KEY = 'ai-coding-journey:v1';

const defaultSessions = [
  { id: 'session-ai-concepts', name: 'AI Coding Concepts' },
  { id: 'session-ai-agent', name: 'Practice with AI Agent' },
  { id: 'session-real-project', name: 'Build Real Project' },
  { id: 'session-review', name: 'Review Code and Learnings' },
];

function createDefaultSessions() {
  return defaultSessions.map((session) => ({ ...session }));
}

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function stringArray(value) {
  return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [];
}

export function getDefaultTrackerState() {
  return {
    version: 1,
    completedTopics: [],
    completedTasks: [],
    notes: {},
    skills: {},
    projectChecks: {},
    timetable: {
      sessions: createDefaultSessions(),
      date: getLocalDateKey(),
      completedSessionIds: [],
    },
    lastLocation: null,
    preferences: {
      timetableOpen: false,
      skillsOpen: false,
      dataOpen: false,
    },
  };
}

export function normalizeTrackerState(input) {
  const defaults = getDefaultTrackerState();
  if (!isRecord(input)) return defaults;

  const today = getLocalDateKey();
  const timetable = isRecord(input.timetable) ? input.timetable : {};
  const sessions = Array.isArray(timetable.sessions)
    ? timetable.sessions
        .filter((session) => isRecord(session) && typeof session.id === 'string' && typeof session.name === 'string')
        .map((session) => ({ id: session.id, name: session.name }))
    : defaults.timetable.sessions;
  const savedDate = typeof timetable.date === 'string' ? timetable.date : today;
  const notes = {};
  const skills = {};
  const projectChecks = {};

  if (isRecord(input.notes)) {
    for (const [key, value] of Object.entries(input.notes)) {
      if (typeof value === 'string') notes[key] = value;
    }
  }

  if (isRecord(input.skills)) {
    for (const [key, value] of Object.entries(input.skills)) {
      if (skillStatuses.includes(value)) skills[key] = value;
    }
  }

  if (isRecord(input.projectChecks)) {
    for (const [key, value] of Object.entries(input.projectChecks)) {
      if (value === true) projectChecks[key] = true;
    }
  }

  const preferences = isRecord(input.preferences) ? input.preferences : {};
  const lastLocation = isRecord(input.lastLocation)
    ? {
        moduleId: String(input.lastLocation.moduleId || ''),
        topicId: String(input.lastLocation.topicId || ''),
      }
    : null;

  return {
    version: 1,
    completedTopics: stringArray(input.completedTopics),
    completedTasks: stringArray(input.completedTasks),
    notes,
    skills,
    projectChecks,
    timetable: {
      sessions,
      date: today,
      completedSessionIds: savedDate === today
        ? stringArray(timetable.completedSessionIds).filter((id) => sessions.some((session) => session.id === id))
        : [],
    },
    lastLocation: lastLocation && lastLocation.topicId ? lastLocation : null,
    preferences: {
      timetableOpen: preferences.timetableOpen === true,
      skillsOpen: preferences.skillsOpen === true,
      dataOpen: preferences.dataOpen === true,
    },
  };
}

export function loadTrackerState() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return getDefaultTrackerState();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeTrackerState(JSON.parse(raw)) : getDefaultTrackerState();
  } catch {
    return getDefaultTrackerState();
  }
}

export function saveTrackerState(state) {
  if (typeof window === 'undefined' || !window.localStorage) return false;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function parseTrackerImport(text) {
  const parsed = JSON.parse(text);
  if (!isRecord(parsed)) {
    throw new Error('The selected file does not contain a valid backup object.');
  }
  return normalizeTrackerState(parsed);
}

export function resetTrackerProgress(state) {
  const defaults = getDefaultTrackerState();
  const sessions = isRecord(state?.timetable) && Array.isArray(state.timetable.sessions)
    ? state.timetable.sessions
    : defaults.timetable.sessions;
  const preferences = isRecord(state?.preferences) ? state.preferences : defaults.preferences;

  return {
    ...defaults,
    timetable: {
      ...defaults.timetable,
      sessions,
      completedSessionIds: [],
    },
    preferences: {
      timetableOpen: preferences.timetableOpen === true,
      skillsOpen: preferences.skillsOpen === true,
      dataOpen: preferences.dataOpen === true,
    },
  };
}

export function getKnownSkillIds() {
  return skillCategories.map((skill) => skill.id);
}
