'use client';

import { TaskCard } from './TaskCard';
import type { Task } from '@/types';

interface DragOverlayCardProps {
  task: Task;
}

export function DragOverlayCard({ task }: DragOverlayCardProps) {
  return <TaskCard task={task} onClick={() => {}} overlay />;
}
