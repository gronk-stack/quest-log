'use client';

import { StickyNote } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { NotesEditor } from './NotesEditor';
import { BOARD_CONFIGS } from '@/lib/constants';

interface NotesPanelProps {
  open: boolean;
}

export function NotesPanel({ open }: NotesPanelProps) {
  const activeBoard = useAppStore((s) => s.activeBoard);
  const toggleNotesPanel = useAppStore((s) => s.toggleNotesPanel);
  const boardConfig = BOARD_CONFIGS[activeBoard];

  if (!open) {
    return (
      <div className="flex flex-col items-center w-11 border-l border-border-subtle bg-surface-card/30 py-3">
        <button
          onClick={toggleNotesPanel}
          className="p-2 rounded-md text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors"
          title="Open notes panel"
        >
          <StickyNote className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-[320px] border-l border-border-subtle bg-surface-card/30 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-border-subtle">
        <StickyNote className="h-4 w-4" style={{ color: boardConfig.color }} />
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-secondary font-mono">
          Notes
        </h2>
      </div>

      {/* Editor */}
      <NotesEditor board={activeBoard} />
    </div>
  );
}
