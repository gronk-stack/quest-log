import type { AppState } from '@/types';

function createBoardState(type: 'daily' | 'weekly' | 'monthly', label: string): AppState['boards'][typeof type] {
  return {
    type,
    label,
    tasks: [],
    todos: [],
    notes: {
      board: type,
      content: '',
      updatedAt: new Date().toISOString(),
    },
  };
}

export const initialState: AppState = {
  boards: {
    daily: createBoardState('daily', 'Daily'),
    weekly: createBoardState('weekly', 'Weekly'),
    monthly: createBoardState('monthly', 'Monthly'),
  },
  activeBoard: 'daily',
  todoSidebarOpen: true,
  notesPanelOpen: true,
};
