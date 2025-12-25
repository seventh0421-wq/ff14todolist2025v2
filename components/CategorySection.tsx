
import React from 'react';
import { Task, TaskCategory } from '../types';
import { TaskItem } from './TaskItem';
import { CATEGORY_ICONS, CATEGORY_COLORS } from '../constants';

interface CategorySectionProps {
  category: TaskCategory;
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ category, tasks, onToggle, onDelete, onUpdateNotes }) => {
  if (tasks.length === 0) return null;

  return (
    <div className="mb-6">
      <div className={`flex items-center gap-2 px-3 py-1 mb-2 border-2 pixel-border inline-flex rounded ${CATEGORY_COLORS[category]}`}>
        {CATEGORY_ICONS[category]}
        <span className="font-bold">{category}</span>
        <span className="ml-2 text-xs opacity-75">({tasks.filter(t => t.completed).length}/{tasks.length})</span>
      </div>
      
      <div className="space-y-1">
        {tasks.map(task => (
          <TaskItem 
            key={task.id} 
            task={task} 
            onToggle={onToggle} 
            onDelete={onDelete} 
            onUpdateNotes={onUpdateNotes}
          />
        ))}
      </div>
    </div>
  );
};
