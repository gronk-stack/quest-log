'use client';

import { Check, Trash2, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';
import type { TodoItem as TodoItemType, BoardType } from '@/types';
import { toast } from 'sonner';

interface TodoItemProps {
  todo: TodoItemType;
  board: BoardType;
}

export function TodoItem({ todo, board }: TodoItemProps) {
  const toggleTodo = useAppStore((s) => s.toggleTodo);
  const deleteTodo = useAppStore((s) => s.deleteTodo);
  const promoteTodoToTask = useAppStore((s) => s.promoteTodoToTask);

  return (
    <div className="group flex items-center gap-2 px-3 py-1.5 hover:bg-surface-hover/50 transition-colors">
      <button
        onClick={() => toggleTodo(board, todo.id)}
        className={cn(
          'flex-shrink-0 h-4 w-4 rounded border transition-colors flex items-center justify-center',
          todo.completed
            ? 'bg-neon-green/20 border-neon-green/50 text-neon-green'
            : 'border-border-medium hover:border-text-muted'
        )}
      >
        {todo.completed && <Check className="h-3 w-3" />}
      </button>
      <span
        className={cn(
          'flex-1 text-sm truncate',
          todo.completed ? 'text-text-muted line-through' : 'text-text-primary'
        )}
      >
        {todo.text}
      </span>
      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => {
            promoteTodoToTask(board, todo.id);
            toast.success('Promoted to task');
          }}
          title="Promote to task"
          className="p-1 rounded text-text-muted hover:text-neon-purple transition-colors"
        >
          <ArrowUpRight className="h-3 w-3" />
        </button>
        <button
          onClick={() => deleteTodo(board, todo.id)}
          title="Delete"
          className="p-1 rounded text-text-muted hover:text-neon-red transition-colors"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
