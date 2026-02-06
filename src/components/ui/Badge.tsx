'use client';

import { cn } from '@/lib/utils';
import { PRIORITY_COLORS } from '@/lib/constants';
import type { Priority } from '@/types';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'tag' | 'priority' | 'board';
  priority?: Priority;
  color?: string;
  className?: string;
}

export function Badge({ children, variant = 'tag', priority, color, className }: BadgeProps) {
  const badgeColor = priority ? PRIORITY_COLORS[priority] : color;

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        {
          'bg-white/5 text-text-secondary border border-border-subtle': variant === 'tag',
          'border text-xs font-mono': variant === 'priority',
          'bg-white/5 text-xs': variant === 'board',
        },
        className
      )}
      style={
        badgeColor
          ? {
              borderColor: `${badgeColor}40`,
              color: badgeColor,
              backgroundColor: `${badgeColor}10`,
            }
          : undefined
      }
    >
      {children}
    </span>
  );
}
