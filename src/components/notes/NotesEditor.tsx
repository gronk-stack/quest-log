'use client';

import { useState, useCallback, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { useDebounce } from '@/hooks/useDebounce';
import type { BoardType } from '@/types';

interface NotesEditorProps {
  board: BoardType;
}

export function NotesEditor({ board }: NotesEditorProps) {
  const content = useAppStore((s) => s.boards[board].notes.content);
  const updateNotes = useAppStore((s) => s.updateNotes);
  const [localContent, setLocalContent] = useState(content);

  useEffect(() => {
    setLocalContent(content);
  }, [content, board]);

  const debouncedSave = useDebounce(
    useCallback(
      (value: string) => {
        updateNotes(board, value);
      },
      [board, updateNotes]
    ),
    300
  );

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setLocalContent(value);
    debouncedSave(value);
  };

  return (
    <textarea
      value={localContent}
      onChange={handleChange}
      placeholder="Type your notes here..."
      className="notes-textarea flex-1 w-full p-3 text-sm text-text-primary placeholder:text-text-muted font-sans leading-relaxed"
    />
  );
}
