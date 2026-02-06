'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Clock, ArrowRightLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { PRIORITY_COLORS, BOARD_CONFIGS } from '@/lib/constants';
import { BoardTransferMenu } from './BoardTransferMenu';
import type { Task } from '@/types';
import { formatDistanceToNow } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onClick: () => void;
  overlay?: boolean;
}

export function TaskCard({ task, onClick, overlay }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { type: 'task', task } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priorityColor = PRIORITY_COLORS[task.priority];

  return (
    <div
      ref={!overlay ? setNodeRef : undefined}
      style={!overlay ? style : undefined}
      className={cn(
        'group relative rounded-lg border bg-surface-card p-3 transition-all card-glow animate-card-enter',
        isDragging ? 'opacity-40 scale-95' : 'opacity-100',
        overlay && 'drag-overlay'
      )}
      {...(!overlay ? attributes : {})}
    >
      {/* Priority indicator */}
      <div
        className="absolute left-0 top-3 bottom-3 w-0.5 rounded-full"
        style={{ backgroundColor: priorityColor }}
      />

      <div className="flex items-start gap-2">
        {/* Drag handle */}
        <button
          className="mt-0.5 cursor-grab text-text-muted opacity-0 group-hover:opacity-100 transition-opacity active:cursor-grabbing"
          {...(!overlay ? listeners : {})}
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <div className="flex-1 min-w-0" onClick={onClick} role="button" tabIndex={0}>
          <p className="text-sm font-medium text-text-primary truncate">{task.title}</p>

          {task.description && (
            <p className="mt-1 text-xs text-text-muted line-clamp-2">{task.description}</p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <Badge variant="priority" priority={task.priority}>
              {task.priority}
            </Badge>
            {task.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="tag">
                {tag}
              </Badge>
            ))}
            {task.tags.length > 3 && (
              <span className="text-xs text-text-muted">+{task.tags.length - 3}</span>
            )}
          </div>

          <div className="mt-2 flex items-center gap-2">
            {task.dueDate && (
              <span className="flex items-center gap-1 text-xs text-text-muted">
                <Clock className="h-3 w-3" />
                {formatDistanceToNow(new Date(task.dueDate), { addSuffix: true })}
              </span>
            )}
            {task.promotedFrom && (
              <span className="flex items-center gap-1 text-xs text-neon-purple">
                <ArrowRightLeft className="h-3 w-3" />
                from {BOARD_CONFIGS[task.promotedFrom].label}
              </span>
            )}
          </div>
        </div>

        {/* Transfer menu */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <BoardTransferMenu task={task} />
        </div>
      </div>
    </div>
  );
}
