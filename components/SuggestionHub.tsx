
import React from 'react';
import { SUGGESTED_TASKS, CATEGORY_ICONS, CATEGORY_COLORS } from '../constants';
import { Task, TaskCategory } from '../types';
import { Star, PlusCircle, Bookmark, Clock } from 'lucide-react';

interface SuggestionHubProps {
  existingTaskNames: string[];
  onAdd: (task: Omit<Task, 'id' | 'completed'>) => void;
}

export const SuggestionHub: React.FC<SuggestionHubProps> = ({ existingTaskNames, onAdd }) => {
  return (
    <div className="bg-[#e7d9c1] p-4 pixel-border mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Bookmark className="w-6 h-6 text-brown-800" />
        <h2 className="text-xl font-bold text-brown-900">冒險者指南：推薦任務</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-2">
        {SUGGESTED_TASKS.map((suggestion, idx) => {
          const isAlreadyAdded = existingTaskNames.includes(suggestion.name);
          
          return (
            <div 
              key={idx} 
              className={`flex items-center justify-between p-2 bg-white border-2 border-brown-300 rounded pixel-card ${isAlreadyAdded ? 'opacity-50 grayscale' : ''}`}
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className={`p-1 rounded text-[10px] border ${CATEGORY_COLORS[suggestion.category]}`}>
                    {suggestion.category}
                  </span>
                  <span className="font-bold text-sm text-gray-800">{suggestion.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-2.5 h-2.5 ${i < suggestion.priority ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  {suggestion.estimatedTime && (
                    <span className="text-[9px] font-bold text-blue-500 flex items-center gap-0.5">
                      <Clock className="w-2.5 h-2.5" />
                      {suggestion.estimatedTime}
                    </span>
                  )}
                </div>
              </div>
              
              <button 
                onClick={() => !isAlreadyAdded && onAdd(suggestion)}
                disabled={isAlreadyAdded}
                className={`p-2 transition-transform active:scale-95 ${isAlreadyAdded ? 'text-gray-300' : 'text-blue-500 hover:text-blue-600'}`}
                title={isAlreadyAdded ? "已在清單中" : "加入清單"}
              >
                <PlusCircle className="w-6 h-6" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
