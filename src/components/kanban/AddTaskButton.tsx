'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import type { BoardType, ColumnStatus } from '@/types';
import { toast } from 'sonner';

interface AddTaskButtonProps {
  board: BoardType;
  column: ColumnStatus;
}

export function AddTaskButton({ board, column }: AddTaskButtonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const addTask = useAppStore((s) => s.addTask);

  const handleSubmit = () => {
    const trimmed = title.trim();
    if (!trimmed) {
      setIsAdding(false);
      return;
    }
    addTask(board, {
      title: trimmed,
      description: '',
      priority: 'medium',
      tags: [],
      board,
      column,
    });
    toast.success('Task created');
    setTitle('');
    setIsAdding(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === 'Escape') {
      setTitle('');
      setIsAdding(false);
    }
  };

  if (isAdding) {
    return (
      <div className="p-2">
        <input
          autoFocus
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSubmit}
          placeholder="Task title..."
          className="w-full rounded-md bg-surface-input border border-border-medium px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-neon-cyan/50"
        />
      </div>
    );
  }

  return (
    <div className="p-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsAdding(true)}
        className="w-full justify-start text-text-muted hover:text-text-secondary"
      >
        <Plus className="h-4 w-4 mr-1" />
        Add task
      </Button>
    </div>
  );
}
