'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { BoardType } from '@/types';
import { useAppStore } from '@/store/useAppStore';

interface TodoInputProps {
  board: BoardType;
}

export function TodoInput({ board }: TodoInputProps) {
  const [text, setText] = useState('');
  const addTodo = useAppStore((s) => s.addTodo);

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    addTodo(board, trimmed);
    setText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex items-center gap-2 p-3 border-b border-border-subtle">
      <button
        onClick={handleSubmit}
        className="flex-shrink-0 text-text-muted hover:text-neon-cyan transition-colors"
      >
        <Plus className="h-4 w-4" />
      </button>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add a quick task..."
        className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
      />
    </div>
  );
}
