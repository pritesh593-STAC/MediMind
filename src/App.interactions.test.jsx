import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from './App';
import { allPracticalTasks, allTopics, totalTopics } from './data/roadmap';
import { STORAGE_KEY } from './utils/storage';

describe('additional tracker interactions', () => {
  it('keeps multiple modules open and supports unchecking a topic', async () => {
    const user = userEvent.setup();
    const firstTopic = allTopics[0];
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Software Engineering Fundamentals/ }));
    await user.click(screen.getByRole('button', { name: /Python for AI Engineering/ }));

    expect(screen.getByRole('button', { name: /Software Engineering Fundamentals/ })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: /Python for AI Engineering/ })).toHaveAttribute('aria-expanded', 'true');

    await user.click(screen.getByRole('checkbox', { name: `Mark ${firstTopic.title} as completed` }));
    await user.click(screen.getByRole('checkbox', { name: `Mark ${firstTopic.title} as incomplete` }));

    expect(screen.getByText(`0 / ${totalTopics} topics completed`)).toBeInTheDocument();
  });

  it('tracks practical tasks separately from topic progress', async () => {
    const user = userEvent.setup();
    const task = allPracticalTasks[0];
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Software Engineering Fundamentals/ }));
    const checkbox = screen.getByRole('checkbox', { name: `Mark ${task.title} as completed` });
    await user.click(checkbox);

    expect(checkbox).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText(`0 / ${totalTopics} topics completed`)).toBeInTheDocument();
    await waitFor(() => {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      expect(saved.completedTasks).toContain(task.id);
    });
  });

  it('updates project checklist status without changing topic progress', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /DevOps and Advanced Projects/ }));
    await user.click(screen.getByRole('button', { name: /AI-powered coding assistant/ }));
    const checkbox = screen.getByRole('checkbox', { name: 'Mark AI-powered coding assistant features checklist item 1 as completed' });
    await user.click(checkbox);

    expect(checkbox).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText(/In progress ·/)).toBeInTheDocument();
    expect(screen.getByText(`0 / ${totalTopics} topics completed`)).toBeInTheDocument();
  });

  it('edits, reorders, and deletes timetable sessions', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Daily Learning Routine/ }));
    const firstSession = screen.getByRole('textbox', { name: 'Session name 1' });
    await user.clear(firstSession);
    await user.type(firstSession, 'AI Concepts Revised');
    await user.click(screen.getByRole('button', { name: 'Move Practice with AI Agent up' }));

    expect(screen.getByRole('textbox', { name: 'Session name 1' })).toHaveValue('Practice with AI Agent');
    await user.click(screen.getByRole('button', { name: 'Delete AI Concepts Revised' }));
    expect(screen.queryByDisplayValue('AI Concepts Revised')).not.toBeInTheDocument();
  });

  it('resets progress after confirmation and keeps timetable session names', async () => {
    const user = userEvent.setup();
    const firstTopic = allTopics[0];
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Software Engineering Fundamentals/ }));
    await user.click(screen.getByRole('checkbox', { name: `Mark ${firstTopic.title} as completed` }));
    await user.click(screen.getByRole('button', { name: /Data & Backup/ }));
    await user.click(screen.getByRole('button', { name: 'Reset progress' }));

    expect(screen.getByText(`0 / ${totalTopics} topics completed`)).toBeInTheDocument();
    expect(screen.getByText('Progress reset.')).toBeInTheDocument();
    await waitFor(() => {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      expect(saved.completedTopics).toEqual([]);
      expect(saved.timetable.sessions).toHaveLength(4);
    });
  });
});
