'use client';

import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { cn } from '@/lib/utils';
import { COLUMN_CONFIGS } from '@/lib/constants';
import { TaskCard } from './TaskCard';
import { AddTaskButton } from './AddTaskButton';
import type { Task, BoardType, ColumnStatus } from '@/types';
import { Inbox } from 'lucide-react';

interface KanbanColumnProps {
  column: ColumnStatus;
  tasks: Task[];
  board: BoardType;
  onTaskClick: (task: Task) => void;
}

export function KanbanColumn({ column, tasks, board, onTaskClick }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `column-${column}`,
    data: { type: 'column', column },
  });

  const config = COLUMN_CONFIGS[column];
  const taskIds = tasks.map((t) => t.id);

  return (
    <div className="flex flex-1 flex-col min-w-0">
      {/* Column header */}
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-border-subtle">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary font-mono">
          {config.label}
        </h3>
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white/5 px-1.5 text-xs font-mono text-text-muted">
          {tasks.length}
        </span>
      </div>

      {/* Task list */}
      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        <div
          ref={setNodeRef}
          className={cn(
            'flex-1 overflow-y-auto p-2 space-y-2 transition-colors',
            isOver && 'bg-neon-cyan/5'
          )}
        >
          {tasks.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-text-muted">
              <Inbox className="h-8 w-8 mb-2 opacity-30" />
              <p className="text-xs">No tasks</p>
            </div>
          )}
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
          ))}
        </div>
      </SortableContext>

      {/* Add task button */}
      {column !== 'complete' && <AddTaskButton board={board} column={column} />}
    </div>
  );
}
