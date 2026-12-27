import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';
import { allTopics, totalTopics } from './data/roadmap';
import { getDefaultTrackerState, STORAGE_KEY } from './utils/storage';

describe('AI Coding Journey', () => {
  it('renders collapsed modules and calculates the initial total from roadmap data', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'AI Coding Journey' })).toBeInTheDocument();
    expect(screen.getByText(`0 / ${totalTopics} topics completed`)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Software Engineering Fundamentals/ })).toHaveAttribute('aria-expanded', 'false');
  });

  it('expands a module, completes a topic, and saves progress', async () => {
    const user = userEvent.setup();
    const firstTopic = allTopics[0];
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Software Engineering Fundamentals/ }));
    const checkbox = screen.getByRole('checkbox', { name: `Mark ${firstTopic.title} as completed` });
    await user.click(checkbox);

    expect(checkbox).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText(`1 / ${totalTopics} topics completed`)).toBeInTheDocument();
    expect(screen.getByText(firstTopic.title)).toHaveClass('line-through');
    await waitFor(() => {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      expect(saved.completedTopics).toContain(firstTopic.id);
    });
  });

  it('opens the first unfinished topic with Continue Learning', async () => {
    const user = userEvent.setup();
    const firstTopic = allTopics[0];
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Continue Learning/ }));

    expect(screen.getByLabelText(`Personal notes for ${firstTopic.title}`)).toBeInTheDocument();
  });

  it('searches topics and closes the popup with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Search learning topics' }));
    const input = screen.getByRole('textbox', { name: 'Search topics and practical tasks' });
    await user.type(input, 'Agent Loop');

    expect(screen.getByRole('button', { name: /Agent loops/i })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('saves personal topic notes', async () => {
    const user = userEvent.setup();
    const firstTopic = allTopics[0];
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Software Engineering Fundamentals/ }));
    await user.click(screen.getByRole('button', { name: firstTopic.title }));
    const notes = screen.getByLabelText(`Personal notes for ${firstTopic.title}`);
    await user.type(notes, 'Remember context windows');

    await waitFor(() => {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      expect(saved.notes[firstTopic.id]).toBe('Remember context windows');
    });
  });

  it('adds and completes a daily timetable session', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Daily Learning Routine/ }));
    await user.type(screen.getByRole('textbox', { name: 'New learning session' }), 'Review agents');
    await user.click(screen.getByRole('button', { name: 'Add' }));

    expect(screen.getByDisplayValue('Review agents')).toBeInTheDocument();
    const checkbox = screen.getByRole('checkbox', { name: 'Mark Review agents as completed for today' });
    await user.click(checkbox);
    expect(checkbox).toHaveAttribute('aria-checked', 'true');
  });

  it('updates a manual skill status', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Skills Tracker/ }));
    const select = screen.getByRole('combobox', { name: 'Python status' });
    await user.selectOptions(select, 'Practiced');

    expect(select).toHaveValue('Practiced');
  });

  it('imports a JSON backup', async () => {
    const user = userEvent.setup();
    const firstTopic = allTopics[0];
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Data & Backup/ }));
    const backup = { ...getDefaultTrackerState(), completedTopics: [firstTopic.id] };
    const file = new File([JSON.stringify(backup)], 'backup.json', { type: 'application/json' });
    fireEvent.change(screen.getByLabelText('Import progress JSON file'), { target: { files: [file] } });

    expect(await screen.findByText('Progress imported successfully.')).toBeInTheDocument();
    expect(screen.getByText(`1 / ${totalTopics} topics completed`)).toBeInTheDocument();
  });
});
