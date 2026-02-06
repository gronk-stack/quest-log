import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type { AppState, AppActions, BoardType, ColumnStatus, Task } from '@/types';
import { initialState } from './initialData';
import { generateId, now } from '@/lib/utils';
import { STORAGE_KEY } from '@/lib/constants';

export const useAppStore = create<AppState & AppActions>()(
  persist(
    immer((set) => ({
      ...initialState,

      setActiveBoard: (board: BoardType) =>
        set((state) => {
          state.activeBoard = board;
        }),

      toggleTodoSidebar: () =>
        set((state) => {
          state.todoSidebarOpen = !state.todoSidebarOpen;
        }),

      toggleNotesPanel: () =>
        set((state) => {
          state.notesPanelOpen = !state.notesPanelOpen;
        }),

      addTask: (board, taskData) =>
        set((state) => {
          const tasks = state.boards[board].tasks;
          const columnTasks = tasks.filter((t: Task) => t.column === taskData.column);
          const newTask: Task = {
            ...taskData,
            id: generateId(),
            order: columnTasks.length,
            createdAt: now(),
            updatedAt: now(),
          };
          state.boards[board].tasks.push(newTask);
        }),

      updateTask: (taskId, board, updates) =>
        set((state) => {
          const idx = state.boards[board].tasks.findIndex((t: Task) => t.id === taskId);
          if (idx !== -1) {
            Object.assign(state.boards[board].tasks[idx], updates, { updatedAt: now() });
          }
        }),

      deleteTask: (taskId, board) =>
        set((state) => {
          state.boards[board].tasks = state.boards[board].tasks.filter(
            (t: Task) => t.id !== taskId
          );
        }),

      moveTaskWithinBoard: (taskId, board, toColumn, toIndex) =>
        set((state) => {
          const tasks = state.boards[board].tasks;
          const task = tasks.find((t: Task) => t.id === taskId);
          if (!task) return;

          const fromColumn = task.column;
          task.column = toColumn;
          task.updatedAt = now();
          if (toColumn === 'complete' && fromColumn !== 'complete') {
            task.completedAt = now();
          }

          // Reindex target column
          const columnTasks = tasks
            .filter((t: Task) => t.column === toColumn && t.id !== taskId)
            .sort((a: Task, b: Task) => a.order - b.order);
          columnTasks.splice(toIndex, 0, task);
          columnTasks.forEach((t: Task, i: number) => {
            t.order = i;
          });

          // Reindex source column if different
          if (fromColumn !== toColumn) {
            const sourceTasks = tasks
              .filter((t: Task) => t.column === fromColumn)
              .sort((a: Task, b: Task) => a.order - b.order);
            sourceTasks.forEach((t: Task, i: number) => {
              t.order = i;
            });
          }
        }),

      reorderTaskInColumn: (taskId, board, column, toIndex) =>
        set((state) => {
          const tasks = state.boards[board].tasks;
          const columnTasks = tasks
            .filter((t: Task) => t.column === column)
            .sort((a: Task, b: Task) => a.order - b.order);

          const fromIndex = columnTasks.findIndex((t: Task) => t.id === taskId);
          if (fromIndex === -1) return;

          const [moved] = columnTasks.splice(fromIndex, 1);
          columnTasks.splice(toIndex, 0, moved);
          columnTasks.forEach((t: Task, i: number) => {
            t.order = i;
          });
        }),

      transferTask: (taskId, fromBoard, toBoard) =>
        set((state) => {
          const fromTasks = state.boards[fromBoard].tasks;
          const idx = fromTasks.findIndex((t: Task) => t.id === taskId);
          if (idx === -1) return;

          const [task] = fromTasks.splice(idx, 1);
          task.board = toBoard;
          task.column = 'todo';
          task.promotedFrom = fromBoard;
          task.updatedAt = now();
          task.completedAt = undefined;

          const toTasks = state.boards[toBoard].tasks;
          const todoTasks = toTasks.filter((t: Task) => t.column === 'todo');
          task.order = todoTasks.length;
          toTasks.push(task);
        }),

      addTodo: (board, text) =>
        set((state) => {
          const todos = state.boards[board].todos;
          todos.push({
            id: generateId(),
            text,
            completed: false,
            board,
            order: todos.length,
            createdAt: now(),
          });
        }),

      toggleTodo: (board, todoId) =>
        set((state) => {
          const todo = state.boards[board].todos.find((t) => t.id === todoId);
          if (todo) {
            todo.completed = !todo.completed;
          }
        }),

      deleteTodo: (board, todoId) =>
        set((state) => {
          state.boards[board].todos = state.boards[board].todos.filter(
            (t) => t.id !== todoId
          );
        }),

      promoteTodoToTask: (board, todoId) =>
        set((state) => {
          const todos = state.boards[board].todos;
          const idx = todos.findIndex((t) => t.id === todoId);
          if (idx === -1) return;

          const [todo] = todos.splice(idx, 1);
          const tasks = state.boards[board].tasks;
          const todoTasks = tasks.filter((t: Task) => t.column === 'todo');

          tasks.push({
            id: generateId(),
            title: todo.text,
            description: '',
            priority: 'medium' as const,
            tags: [],
            board,
            column: 'todo' as ColumnStatus,
            order: todoTasks.length,
            createdAt: now(),
            updatedAt: now(),
          });
        }),

      updateNotes: (board, content) =>
        set((state) => {
          state.boards[board].notes.content = content;
          state.boards[board].notes.updatedAt = now();
        }),
    })),
    {
      name: STORAGE_KEY,
    }
  )
);
