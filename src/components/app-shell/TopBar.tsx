'use client';

import { Gamepad2, PanelLeft, PanelRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { BoardTab } from './BoardTab';
import type { BoardType } from '@/types';

const boards: BoardType[] = ['daily', 'weekly', 'monthly'];

export function TopBar() {
  const activeBoard = useAppStore((s) => s.activeBoard);
  const setActiveBoard = useAppStore((s) => s.setActiveBoard);
  const toggleTodoSidebar = useAppStore((s) => s.toggleTodoSidebar);
  const toggleNotesPanel = useAppStore((s) => s.toggleNotesPanel);
  const todoSidebarOpen = useAppStore((s) => s.todoSidebarOpen);
  const notesPanelOpen = useAppStore((s) => s.notesPanelOpen);

  return (
    <header className="flex items-center justify-between border-b border-border-subtle bg-surface-card/50 px-4 h-14">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Gamepad2 className="h-5 w-5 text-neon-cyan" />
          <h1 className="text-base font-bold tracking-tight font-mono text-text-primary">
            QUEST LOG
          </h1>
        </div>
      </div>

      <nav className="flex items-center gap-1">
        {boards.map((board) => (
          <BoardTab
            key={board}
            board={board}
            active={activeBoard === board}
            onClick={() => setActiveBoard(board)}
          />
        ))}
      </nav>

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTodoSidebar}
          title="Toggle todo sidebar"
          className={todoSidebarOpen ? 'text-neon-cyan' : ''}
        >
          <PanelLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleNotesPanel}
          title="Toggle notes panel"
          className={notesPanelOpen ? 'text-neon-cyan' : ''}
        >
          <PanelRight className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
