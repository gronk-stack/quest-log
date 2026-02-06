'use client';

import { useMemo } from 'react';
import { useAppStore } from '@/store/useAppStore';
import type { BoardType, ColumnStatus, Task } from '@/types';

export function useBoardTasks(board: BoardType, column: ColumnStatus): Task[] {
  const tasks = useAppStore((s) => s.boards[board].tasks);
  return useMemo(
    () => tasks.filter((t) => t.column === column).sort((a, b) => a.order - b.order),
    [tasks, column]
  );
}
