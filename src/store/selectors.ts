import { useAppStore } from './useAppStore';
import type { BoardType, ColumnStatus } from '@/types';
import { useMemo } from 'react';

export function useActiveBoard() {
  return useAppStore((s) => s.boards[s.activeBoard]);
}

export function useActiveBoardType() {
  return useAppStore((s) => s.activeBoard);
}

export function useBoardTasks(board: BoardType, column: ColumnStatus) {
  const tasks = useAppStore((s) => s.boards[board].tasks);
  return useMemo(
    () => tasks.filter((t) => t.column === column).sort((a, b) => a.order - b.order),
    [tasks, column]
  );
}

export function useBoardTodos(board: BoardType) {
  const todos = useAppStore((s) => s.boards[board].todos);
  return useMemo(
    () => [...todos].sort((a, b) => a.order - b.order),
    [todos]
  );
}

export function useBoardNotes(board: BoardType) {
  return useAppStore((s) => s.boards[board].notes);
}
