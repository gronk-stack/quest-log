export type BoardType = 'daily' | 'weekly' | 'monthly';
export type ColumnStatus = 'todo' | 'in-progress' | 'complete';
export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  tags: string[];
  board: BoardType;
  column: ColumnStatus;
  order: number;
  createdAt: string;
  updatedAt: string;
  dueDate?: string;
  completedAt?: string;
  promotedFrom?: BoardType;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  board: BoardType;
  order: number;
  createdAt: string;
}

export interface BoardNotes {
  board: BoardType;
  content: string;
  updatedAt: string;
}

export interface BoardState {
  type: BoardType;
  label: string;
  tasks: Task[];
  todos: TodoItem[];
  notes: BoardNotes;
}

export interface AppState {
  boards: Record<BoardType, BoardState>;
  activeBoard: BoardType;
  todoSidebarOpen: boolean;
  notesPanelOpen: boolean;
}

export interface AppActions {
  setActiveBoard: (board: BoardType) => void;
  toggleTodoSidebar: () => void;
  toggleNotesPanel: () => void;
  addTask: (board: BoardType, task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'order'>) => void;
  updateTask: (taskId: string, board: BoardType, updates: Partial<Task>) => void;
  deleteTask: (taskId: string, board: BoardType) => void;
  moveTaskWithinBoard: (taskId: string, board: BoardType, toColumn: ColumnStatus, toIndex: number) => void;
  reorderTaskInColumn: (taskId: string, board: BoardType, column: ColumnStatus, toIndex: number) => void;
  transferTask: (taskId: string, fromBoard: BoardType, toBoard: BoardType) => void;
  addTodo: (board: BoardType, text: string) => void;
  toggleTodo: (board: BoardType, todoId: string) => void;
  deleteTodo: (board: BoardType, todoId: string) => void;
  promoteTodoToTask: (board: BoardType, todoId: string) => void;
  updateNotes: (board: BoardType, content: string) => void;
}
