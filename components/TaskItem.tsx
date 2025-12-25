
import React, { useState } from 'react';
import { Task } from '../types';
import { Star, CheckCircle, Circle, Trash2, ChevronDown, ChevronUp, StickyNote, Clock } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete, onUpdateNotes }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localNotes, setLocalNotes] = useState(task.notes || '');

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setLocalNotes(value);
    onUpdateNotes(task.id, value);
  };

  return (
    <div className={`flex flex-col mb-2 pixel-card transition-all ${task.completed ? 'opacity-60' : 'hover:scale-[1.01]'}`}>
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3 flex-1 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onToggle(task.id);
            }}
            className="focus:outline-none"
          >
            {task.completed ? (
              <CheckCircle className="w-6 h-6 text-green-600" />
            ) : (
              <Circle className="w-6 h-6 text-gray-400" />
            )}
          </button>
          <div className="flex flex-col flex-1">
            <span className={`text-lg font-bold ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
              {task.name}
            </span>
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3 h-3 ${i < task.priority ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              
              {task.estimatedTime && (
                <div className="flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 border border-blue-200 rounded">
                  <Clock className="w-2.5 h-2.5" />
                  {task.estimatedTime}
                </div>
              )}

              {task.notes && !isExpanded && (
                <StickyNote className="w-3 h-3 text-brown-400" />
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 text-gray-400 hover:text-brown-600 transition-colors"
            title="查看備註"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          <button 
            onClick={() => onDelete(task.id)}
            className="p-1 text-gray-400 hover:text-red-500 transition-colors"
            title="刪除任務"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="px-3 pb-3 pt-1 border-t-2 border-dashed border-gray-100">
          <label className="text-[10px] font-bold text-brown-500 mb-1 flex items-center gap-1">
            <StickyNote className="w-3 h-3" /> 任務備註 / 備忘錄
          </label>
          <textarea
            value={localNotes}
            onChange={handleNotesChange}
            placeholder="在這邊輸入詳細細節... (例如: 隊友、座標、掉落物)"
            className="w-full p-2 text-xs font-bold bg-[#fffdf0] border-2 border-brown-200 outline-none focus:border-brown-400 min-h-[60px] resize-y"
          />
        </div>
      )}
    </div>
  );
};
