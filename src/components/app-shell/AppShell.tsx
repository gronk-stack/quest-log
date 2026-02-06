'use client';

import { useHydration } from '@/hooks/useHydration';
import { useAppStore } from '@/store/useAppStore';
import { TopBar } from './TopBar';
import { KanbanBoard } from '@/components/kanban/KanbanBoard';
import { TodoSidebar } from '@/components/sidebar/TodoSidebar';
import { NotesPanel } from '@/components/notes/NotesPanel';
import { Toaster } from 'sonner';

export function AppShell() {
  const hydrated = useHydration();
  const todoSidebarOpen = useAppStore((s) => s.todoSidebarOpen);
  const notesPanelOpen = useAppStore((s) => s.notesPanelOpen);

  if (!hydrated) {
    return (
      <div className="flex h-screen items-center justify-center bg-surface-body">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-neon-cyan border-t-transparent" />
          <p className="text-sm text-text-muted font-mono">Loading Quest Log...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-surface-body">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <TodoSidebar open={todoSidebarOpen} />
        <KanbanBoard />
        <NotesPanel open={notesPanelOpen} />
      </div>
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#111827',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#e2e8f0',
          },
        }}
      />
    </div>
  );
}
