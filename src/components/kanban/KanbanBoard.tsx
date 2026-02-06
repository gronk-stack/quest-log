'use client';

import { useState, useCallback, useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragOverEvent,
  type DragEndEvent,
} from '@dnd-kit/core';
import { useAppStore } from '@/store/useAppStore';
import { KanbanColumn } from './KanbanColumn';
import { DragOverlayCard } from './DragOverlayCard';
import { TaskModal } from './TaskModal';
import { COLUMNS } from '@/lib/constants';
import type { Task, ColumnStatus } from '@/types';

export function KanbanBoard() {
  const activeBoard = useAppStore((s) => s.activeBoard);
  const allTasks = useAppStore((s) => s.boards[s.activeBoard].tasks);
  const moveTaskWithinBoard = useAppStore((s) => s.moveTaskWithinBoard);
  const reorderTaskInColumn = useAppStore((s) => s.reorderTaskInColumn);

  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const todoTasks = useMemo(
    () => allTasks.filter((t) => t.column === 'todo').sort((a, b) => a.order - b.order),
    [allTasks]
  );
  const inProgressTasks = useMemo(
    () => allTasks.filter((t) => t.column === 'in-progress').sort((a, b) => a.order - b.order),
    [allTasks]
  );
  const completeTasks = useMemo(
    () => allTasks.filter((t) => t.column === 'complete').sort((a, b) => a.order - b.order),
    [allTasks]
  );

  const columnTasksMap: Record<ColumnStatus, Task[]> = useMemo(
    () => ({ 'todo': todoTasks, 'in-progress': inProgressTasks, 'complete': completeTasks }),
    [todoTasks, inProgressTasks, completeTasks]
  );

  const getColumnTasks = useCallback(
    (column: ColumnStatus) => columnTasksMap[column],
    [columnTasksMap]
  );

  const findTaskColumn = (taskId: string): ColumnStatus | null => {
    const task = allTasks.find((t) => t.id === taskId);
    return task ? task.column : null;
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = allTasks.find((t) => t.id === active.id);
    if (task) setActiveTask(task);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeColumn = findTaskColumn(activeId);
    let overColumn: ColumnStatus | null = null;

    // Check if dropping over a column droppable
    if (overId.startsWith('column-')) {
      overColumn = overId.replace('column-', '') as ColumnStatus;
    } else {
      // Dropping over another task
      overColumn = findTaskColumn(overId);
    }

    if (!activeColumn || !overColumn || activeColumn === overColumn) return;

    // Move to new column - place at end for now, onDragEnd will finalize position
    const targetTasks = getColumnTasks(overColumn);
    moveTaskWithinBoard(activeId, activeBoard, overColumn, targetTasks.length);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeColumn = findTaskColumn(activeId);
    if (!activeColumn) return;

    let targetColumn: ColumnStatus = activeColumn;
    let targetIndex = 0;

    if (overId.startsWith('column-')) {
      targetColumn = overId.replace('column-', '') as ColumnStatus;
      targetIndex = getColumnTasks(targetColumn).filter((t) => t.id !== activeId).length;
    } else {
      const overTask = allTasks.find((t) => t.id === overId);
      if (overTask) {
        targetColumn = overTask.column;
        const columnTasks = getColumnTasks(targetColumn).filter((t) => t.id !== activeId);
        targetIndex = columnTasks.findIndex((t) => t.id === overId);
        if (targetIndex === -1) targetIndex = columnTasks.length;
      }
    }

    if (activeColumn === targetColumn) {
      reorderTaskInColumn(activeId, activeBoard, targetColumn, targetIndex);
    } else {
      moveTaskWithinBoard(activeId, activeBoard, targetColumn, targetIndex);
    }
  };

  const handleTaskClick = (task: Task) => {
    setEditTask(task);
    setModalOpen(true);
  };

  return (
    <div className="flex flex-1 overflow-hidden">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex flex-1 divide-x divide-border-subtle">
          {COLUMNS.map((column) => (
            <KanbanColumn
              key={column}
              column={column}
              tasks={getColumnTasks(column)}
              board={activeBoard}
              onTaskClick={handleTaskClick}
            />
          ))}
        </div>

        <DragOverlay dropAnimation={null}>
          {activeTask && <DragOverlayCard task={activeTask} />}
        </DragOverlay>
      </DndContext>

      <TaskModal task={editTask} open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
