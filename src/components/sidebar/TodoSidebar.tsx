'use client';

import { useMemo } from 'react';
import { ListTodo } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';
import { TodoInput } from './TodoInput';
import { TodoItem } from './TodoItem';
import { BOARD_CONFIGS } from '@/lib/constants';

interface TodoSidebarProps {
  open: boolean;
}

export function TodoSidebar({ open }: TodoSidebarProps) {
  const activeBoard = useAppStore((s) => s.activeBoard);
  const rawTodos = useAppStore((s) => s.boards[s.activeBoard].todos);
  const toggleTodoSidebar = useAppStore((s) => s.toggleTodoSidebar);
  const boardConfig = BOARD_CONFIGS[activeBoard];

  const todos = useMemo(
    () => [...rawTodos].sort((a, b) => a.order - b.order),
    [rawTodos]
  );
  const activeTodos = useMemo(() => todos.filter((t) => !t.completed), [todos]);
  const completedTodos = useMemo(() => todos.filter((t) => t.completed), [todos]);

  if (!open) {
    return (
      <div className="flex flex-col items-center w-11 border-r border-border-subtle bg-surface-card/30 py-3">
        <button
          onClick={toggleTodoSidebar}
          className="p-2 rounded-md text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors"
          title="Open todo sidebar"
        >
          <ListTodo className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-[280px] border-r border-border-subtle bg-surface-card/30 overflow-hidden transition-all">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-border-subtle">
        <div className="flex items-center gap-2">
          <ListTodo className="h-4 w-4" style={{ color: boardConfig.color }} />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-text-secondary font-mono">
            Quick Tasks
          </h2>
          {todos.length > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white/5 px-1.5 text-xs font-mono text-text-muted">
              {activeTodos.length}
            </span>
          )}
        </div>
      </div>

      {/* Input */}
      <TodoInput board={activeBoard} />

      {/* Todo list */}
      <div className="flex-1 overflow-y-auto">
        {activeTodos.length === 0 && completedTodos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-text-muted">
            <ListTodo className="h-8 w-8 mb-2 opacity-30" />
            <p className="text-xs">No quick tasks yet</p>
          </div>
        )}

        {activeTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} board={activeBoard} />
        ))}

        {completedTodos.length > 0 && (
          <>
            <div className="px-3 py-2 mt-2">
              <p className="text-xs text-text-muted font-mono">
                Completed ({completedTodos.length})
              </p>
            </div>
            {completedTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} board={activeBoard} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
