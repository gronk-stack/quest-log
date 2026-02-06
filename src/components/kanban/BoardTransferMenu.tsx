'use client';

import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { ArrowRightLeft } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { BOARD_CONFIGS } from '@/lib/constants';
import type { Task, BoardType } from '@/types';
import { toast } from 'sonner';

interface BoardTransferMenuProps {
  task: Task;
}

const boards: BoardType[] = ['daily', 'weekly', 'monthly'];

export function BoardTransferMenu({ task }: BoardTransferMenuProps) {
  const transferTask = useAppStore((s) => s.transferTask);
  const otherBoards = boards.filter((b) => b !== task.board);

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button className="rounded-md p-1 text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
          <ArrowRightLeft className="h-3.5 w-3.5" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="z-50 min-w-[160px] rounded-lg border border-border-medium bg-surface-card p-1 shadow-xl"
          sideOffset={5}
          align="end"
        >
          <DropdownMenu.Label className="px-2 py-1.5 text-xs font-medium text-text-muted">
            Move to board
          </DropdownMenu.Label>
          {otherBoards.map((board) => {
            const config = BOARD_CONFIGS[board];
            return (
              <DropdownMenu.Item
                key={board}
                className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-text-primary cursor-pointer outline-none hover:bg-surface-hover focus:bg-surface-hover"
                onClick={() => {
                  transferTask(task.id, task.board, board);
                  toast.success(`Moved to ${config.label}`);
                }}
              >
                <div
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: config.color }}
                />
                {config.label}
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
