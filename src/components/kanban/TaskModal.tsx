'use client';

import { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store/useAppStore';
import { TAG_PRESETS } from '@/lib/constants';
import { toast } from 'sonner';
import type { Task, Priority, ColumnStatus } from '@/types';

interface TaskModalProps {
  task: Task | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TaskModal({ task, open, onOpenChange }: TaskModalProps) {
  const updateTask = useAppStore((s) => s.updateTask);
  const deleteTask = useAppStore((s) => s.deleteTask);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [tags, setTags] = useState<string[]>([]);
  const [column, setColumn] = useState<ColumnStatus>('todo');
  const [dueDate, setDueDate] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setPriority(task.priority);
      setTags([...task.tags]);
      setColumn(task.column);
      setDueDate(task.dueDate ? task.dueDate.split('T')[0] : '');
      setConfirmDelete(false);
    }
  }, [task]);

  if (!task) return null;

  const handleSave = () => {
    updateTask(task.id, task.board, {
      title: title.trim() || task.title,
      description,
      priority,
      tags,
      column,
      dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
    });
    toast.success('Task updated');
    onOpenChange(false);
  };

  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    deleteTask(task.id, task.board);
    toast.success('Task deleted');
    onOpenChange(false);
  };

  const toggleTag = (tag: string) => {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Edit Task">
      <div className="space-y-4">
        {/* Title */}
        <div>
          <label className="text-xs font-medium text-text-secondary mb-1 block">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-md bg-surface-input border border-border-medium px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-neon-cyan/50"
          />
        </div>

        {/* Description */}
        <div>
          <label className="text-xs font-medium text-text-secondary mb-1 block">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full rounded-md bg-surface-input border border-border-medium px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-neon-cyan/50 resize-none"
          />
        </div>

        {/* Priority + Status row */}
        <div className="flex gap-3">
          <div className="flex-1">
            <label className="text-xs font-medium text-text-secondary mb-1 block">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="w-full rounded-md bg-surface-input border border-border-medium px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-neon-cyan/50"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="text-xs font-medium text-text-secondary mb-1 block">Status</label>
            <select
              value={column}
              onChange={(e) => setColumn(e.target.value as ColumnStatus)}
              className="w-full rounded-md bg-surface-input border border-border-medium px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-neon-cyan/50"
            >
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="complete">Complete</option>
            </select>
          </div>
        </div>

        {/* Due Date */}
        <div>
          <label className="text-xs font-medium text-text-secondary mb-1 block">Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full rounded-md bg-surface-input border border-border-medium px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-neon-cyan/50"
          />
        </div>

        {/* Tags */}
        <div>
          <label className="text-xs font-medium text-text-secondary mb-1 block">Tags</label>
          <div className="flex flex-wrap gap-1.5">
            {TAG_PRESETS.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`rounded-full px-2.5 py-0.5 text-xs transition-colors border ${
                  tags.includes(tag)
                    ? 'bg-neon-cyan/10 border-neon-cyan/30 text-neon-cyan'
                    : 'bg-surface-hover border-border-subtle text-text-muted hover:text-text-secondary'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-border-subtle">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            className={confirmDelete ? 'text-neon-red hover:text-neon-red' : 'text-text-muted'}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            {confirmDelete ? 'Click again to confirm' : 'Delete'}
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button variant="neon" size="sm" onClick={handleSave}>
              Save
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
