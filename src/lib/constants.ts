import type { BoardType, ColumnStatus } from '@/types';

export const BOARD_CONFIGS: Record<BoardType, { label: string; color: string; glowColor: string }> = {
  daily: { label: 'Daily', color: '#00f0ff', glowColor: 'rgba(0, 240, 255, 0.3)' },
  weekly: { label: 'Weekly', color: '#a855f7', glowColor: 'rgba(168, 85, 247, 0.3)' },
  monthly: { label: 'Monthly', color: '#ff00aa', glowColor: 'rgba(255, 0, 170, 0.3)' },
};

export const COLUMN_CONFIGS: Record<ColumnStatus, { label: string }> = {
  'todo': { label: 'Todo' },
  'in-progress': { label: 'In Progress' },
  'complete': { label: 'Complete' },
};

export const COLUMNS: ColumnStatus[] = ['todo', 'in-progress', 'complete'];

export const PRIORITY_COLORS: Record<string, string> = {
  critical: '#ff3366',
  high: '#ff6b2b',
  medium: '#ffaa00',
  low: '#00f0ff',
};

export const TAG_PRESETS = [
  'gameplay', 'art', 'audio', 'ui', 'networking',
  'optimization', 'bug', 'feature', 'level-design', 'animation',
  'shader', 'physics', 'ai', 'tools', 'documentation',
];

export const STORAGE_KEY = 'gamedev-pm-storage';
