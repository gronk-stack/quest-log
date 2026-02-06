'use client';

import { cn } from '@/lib/utils';
import { BOARD_CONFIGS } from '@/lib/constants';
import type { BoardType } from '@/types';

interface BoardTabProps {
  board: BoardType;
  active: boolean;
  onClick: () => void;
}

export function BoardTab({ board, active, onClick }: BoardTabProps) {
  const config = BOARD_CONFIGS[board];

  return (
    <button
      onClick={onClick}
      className={cn(
        'tab-underline px-4 py-2 text-sm font-medium transition-colors rounded-t-md',
        active ? 'active text-text-primary' : 'text-text-muted hover:text-text-secondary'
      )}
      style={{ '--tab-color': config.color } as React.CSSProperties}
    >
      {config.label}
    </button>
  );
}
