import { useCallback, useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import DailyTimetable from './components/DailyTimetable';
import DataManager from './components/DataManager';
import ProgressOverview from './components/ProgressOverview';
import Roadmap from './components/Roadmap';
import SearchPopup from './components/SearchPopup';
import SkillsTracker from './components/SkillsTracker';
import { allPracticalTasks, allTopics, findPracticalTask, findTopic, roadmapModules } from './data/roadmap';
import { getLocalDateKey } from './utils/date';
import { getCompletedModuleCount, getCurrentModule, getFirstIncompleteTopic, getOverallProgress } from './utils/progress';
import { loadTrackerState, parseTrackerImport, resetTrackerProgress, saveTrackerState } from './utils/storage';

function toggleValue(values, value) {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

function createSessionId() {
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function scrollToElement(id) {
  window.setTimeout(() => {
    const element = document.getElementById(id);
    if (element && typeof element.scrollIntoView === 'function') {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, 50);
}

function readFileAsText(file) {
  if (typeof file.text === 'function') return file.text();

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error('Could not read the selected file.'));
    reader.readAsText(file);
  });
}

export default function App() {
  const [tracker, setTracker] = useState(loadTrackerState);
  const [expandedModules, setExpandedModules] = useState([]);
  const [expandedTopics, setExpandedTopics] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dataMessage, setDataMessage] = useState('');

  const overall = useMemo(() => getOverallProgress(tracker.completedTopics), [tracker.completedTopics]);
  const currentModule = useMemo(() => getCurrentModule(tracker.completedTopics), [tracker.completedTopics]);
  const completedModules = useMemo(() => getCompletedModuleCount(tracker.completedTopics), [tracker.completedTopics]);
  const firstIncompleteTopic = useMemo(() => getFirstIncompleteTopic(tracker.completedTopics), [tracker.completedTopics]);
  const searchItems = useMemo(() => {
    return [
      ...allTopics.map((topic) => ({ ...topic, kind: 'topic' })),
      ...allPracticalTasks.map((task) => ({ ...task, kind: 'task' })),
    ];
  }, []);

  useEffect(() => {
    saveTrackerState(tracker);
  }, [tracker]);

  useEffect(() => {
    const resetIfNewDay = () => {
      const today = getLocalDateKey();
      setTracker((previous) => {
        if (previous.timetable.date === today) return previous;
        return {
          ...previous,
          timetable: { ...previous.timetable, date: today, completedSessionIds: [] },
        };
      });
    };

    resetIfNewDay();
    const interval = window.setInterval(resetIfNewDay, 60000);
    return () => window.clearInterval(interval);
  }, []);

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  function toggleModule(moduleId) {
    setExpandedModules((previous) => toggleValue(previous, moduleId));
  }

  function toggleTopicDetails(topicId) {
    setExpandedTopics((previous) => toggleValue(previous, topicId));
  }

  function toggleTopic(topicId) {
    setTracker((previous) => {
      const match = findTopic(topicId);
      return {
        ...previous,
        completedTopics: toggleValue(previous.completedTopics, topicId),
        lastLocation: match ? { moduleId: match.module.id, topicId } : previous.lastLocation,
      };
    });
  }

  function toggleTask(taskId) {
    setTracker((previous) => ({
      ...previous,
      completedTasks: toggleValue(previous.completedTasks, taskId),
    }));
  }

  function updateNote(topicId, note) {
    setTracker((previous) => ({
      ...previous,
      notes: { ...previous.notes, [topicId]: note },
    }));
  }

  function openTopic(topicId) {
    const match = findTopic(topicId);
    if (!match) return;

    setExpandedModules((previous) => previous.includes(match.module.id) ? previous : [...previous, match.module.id]);
    setExpandedTopics((previous) => previous.includes(topicId) ? previous : [...previous, topicId]);
    setTracker((previous) => ({ ...previous, lastLocation: { moduleId: match.module.id, topicId } }));
    setSearchOpen(false);
    scrollToElement(`topic-${topicId}`);
  }

  function openTask(taskId) {
    const match = findPracticalTask(taskId);
    if (!match) return;

    setExpandedModules((previous) => previous.includes(match.module.id) ? previous : [...previous, match.module.id]);
    setSearchOpen(false);
    scrollToElement(`task-${taskId}`);
  }

  function handleSearchSelect(item) {
    if (item.kind === 'task') openTask(item.id);
    else openTopic(item.id);
  }

  function updateTimetable(updater) {
    setTracker((previous) => ({ ...previous, timetable: updater(previous.timetable) }));
  }

  function addSession(name) {
    const session = { id: createSessionId(), name };
    updateTimetable((timetable) => ({ ...timetable, sessions: [...timetable.sessions, session] }));
  }

  function renameSession(sessionId, name) {
    updateTimetable((timetable) => ({
      ...timetable,
      sessions: timetable.sessions.map((session) => session.id === sessionId ? { ...session, name } : session),
    }));
  }

  function deleteSession(sessionId) {
    updateTimetable((timetable) => ({
      ...timetable,
      sessions: timetable.sessions.filter((session) => session.id !== sessionId),
      completedSessionIds: timetable.completedSessionIds.filter((id) => id !== sessionId),
    }));
  }

  function moveSession(sessionId, direction) {
    updateTimetable((timetable) => {
      const index = timetable.sessions.findIndex((session) => session.id === sessionId);
      const targetIndex = index + direction;
      if (index < 0 || targetIndex < 0 || targetIndex >= timetable.sessions.length) return timetable;

      const sessions = [...timetable.sessions];
      [sessions[index], sessions[targetIndex]] = [sessions[targetIndex], sessions[index]];
      return { ...timetable, sessions };
    });
  }

  function toggleSession(sessionId) {
    updateTimetable((timetable) => ({
      ...timetable,
      completedSessionIds: toggleValue(timetable.completedSessionIds, sessionId),
    }));
  }

  function setSkillStatus(skillId, status) {
    setTracker((previous) => ({ ...previous, skills: { ...previous.skills, [skillId]: status } }));
  }

  function toggleProjectCheck(key) {
    setTracker((previous) => {
      const projectChecks = { ...previous.projectChecks };
      if (projectChecks[key]) delete projectChecks[key];
      else projectChecks[key] = true;
      return { ...previous, projectChecks };
    });
  }

  function togglePreference(section) {
    setTracker((previous) => ({
      ...previous,
      preferences: { ...previous.preferences, [section]: !previous.preferences[section] },
    }));
  }

  function handleExport() {
    try {
      const payload = JSON.stringify({ ...tracker, exportedAt: new Date().toISOString() }, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ai-coding-journey-${getLocalDateKey()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
      setDataMessage('Progress exported as JSON.');
    } catch {
      setDataMessage('Could not export progress in this browser.');
    }
  }

  async function handleImport(file) {
    try {
      const text = await readFileAsText(file);
      const imported = parseTrackerImport(text);
      setTracker((previous) => ({ ...imported, preferences: previous.preferences }));
      setExpandedModules([]);
      setExpandedTopics([]);
      setDataMessage('Progress imported successfully.');
    } catch (error) {
      setDataMessage(
        error instanceof SyntaxError
          ? 'Could not import this file because it is not valid JSON.'
          : error.message || 'Could not import this file.',
      );
    }
  }

  function handleReset() {
    const confirmed = window.confirm(
      'Reset completed topics, practical tasks, notes, skills, project checklists, and daily checkmarks? Timetable session names will be kept.',
    );
    if (!confirmed) return;

    setTracker((previous) => resetTrackerProgress(previous));
    setExpandedModules([]);
    setExpandedTopics([]);
    setDataMessage('Progress reset.');
  }

  return (
    <div className="min-h-screen bg-surface text-ink">
      <main className="mx-auto w-full max-w-content px-4 pb-16 sm:px-6">
        <header className="flex items-center justify-between gap-4 pt-8">
          <h1 className="text-base font-semibold uppercase tracking-[0.18em] text-ink sm:text-lg">AI Coding Journey</h1>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search learning topics"
            className="rounded-md p-2 text-muted transition-colors hover:bg-panel hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70"
          >
            <Search size={19} />
          </button>
        </header>

        <ProgressOverview
          overall={overall}
          currentModule={currentModule}
          completedModules={completedModules}
          onContinue={() => firstIncompleteTopic && openTopic(firstIncompleteTopic.id)}
        />

        <Roadmap
          modules={roadmapModules}
          completedTopics={tracker.completedTopics}
          completedTasks={tracker.completedTasks}
          expandedModules={expandedModules}
          expandedTopics={expandedTopics}
          notes={tracker.notes}
          projectChecks={tracker.projectChecks}
          onToggleModule={toggleModule}
          onToggleTopic={toggleTopic}
          onToggleTask={toggleTask}
          onToggleDetails={toggleTopicDetails}
          onNoteChange={updateNote}
          onToggleProjectCheck={toggleProjectCheck}
        />

        <DailyTimetable
          timetable={tracker.timetable}
          open={tracker.preferences.timetableOpen}
          onToggle={() => togglePreference('timetableOpen')}
          onAddSession={addSession}
          onRenameSession={renameSession}
          onDeleteSession={deleteSession}
          onMoveSession={moveSession}
          onToggleSession={toggleSession}
        />

        <SkillsTracker
          skills={tracker.skills}
          open={tracker.preferences.skillsOpen}
          onToggle={() => togglePreference('skillsOpen')}
          onStatusChange={setSkillStatus}
        />

        <DataManager
          open={tracker.preferences.dataOpen}
          onToggle={() => togglePreference('dataOpen')}
          onExport={handleExport}
          onImport={handleImport}
          onReset={handleReset}
          message={dataMessage}
        />

        <footer className="mt-8 text-center text-xs text-muted">Saved locally in your browser · No account required</footer>
      </main>

      <SearchPopup open={searchOpen} onClose={closeSearch} items={searchItems} onSelect={handleSearchSelect} />
    </div>
  );
}
