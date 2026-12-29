import { describe, expect, it } from 'vitest';
import { getLocalDateKey } from './date';
import { getDefaultTrackerState, normalizeTrackerState, parseTrackerImport, resetTrackerProgress } from './storage';

describe('tracker persistence', () => {
  it('creates a default state with today and the starter routine', () => {
    const state = getDefaultTrackerState();

    expect(state.timetable.date).toBe(getLocalDateKey());
    expect(state.timetable.sessions).toHaveLength(4);
    expect(state.completedTopics).toEqual([]);
  });

  it('resets daily checkmarks when the saved date is old', () => {
    const state = normalizeTrackerState({
      timetable: {
        sessions: [{ id: 'one', name: 'One' }],
        date: '2000-01-01',
        completedSessionIds: ['one'],
      },
    });

    expect(state.timetable.date).toBe(getLocalDateKey());
    expect(state.timetable.completedSessionIds).toEqual([]);
  });

  it('rejects invalid import JSON', () => {
    expect(() => parseTrackerImport('[]')).toThrow('valid backup object');
    expect(() => parseTrackerImport('{invalid')).toThrow();
  });

  it('keeps timetable session names when resetting progress', () => {
    const state = {
      ...getDefaultTrackerState(),
      completedTopics: ['topic-id'],
      notes: { 'topic-id': 'Note' },
      timetable: {
        ...getDefaultTrackerState().timetable,
        sessions: [{ id: 'custom', name: 'Custom session' }],
        completedSessionIds: ['custom'],
      },
    };

    const reset = resetTrackerProgress(state);

    expect(reset.completedTopics).toEqual([]);
    expect(reset.notes).toEqual({});
    expect(reset.timetable.sessions).toEqual([{ id: 'custom', name: 'Custom session' }]);
    expect(reset.timetable.completedSessionIds).toEqual([]);
  });
});
