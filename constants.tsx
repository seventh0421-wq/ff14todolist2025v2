
import React from 'react';
import { Task, TaskCategory } from './types';
import { 
  Sword, 
  Pickaxe, 
  Gamepad2, 
  Users, 
  Calendar,
  Star,
  CheckSquare,
  LayoutGrid,
  Gift,
  Shield
} from 'lucide-react';

export const DEFAULT_TASKS: Task[] = [
  { id: '1', name: '討伐殲滅戰', category: TaskCategory.ROULETTE, priority: 5, completed: false, estimatedTime: '5分鐘' },
  { id: '2', name: '隨機任務：練級', category: TaskCategory.ROULETTE, priority: 4, completed: false, estimatedTime: '15分鐘' },
  { id: '3', name: '每日蠻族任務 (3回)', category: TaskCategory.DAILY_TRIBE, priority: 3, completed: false, estimatedTime: '10~15分鐘' },
  { id: '4', name: '仙人微彩 (Mini Cactpot)', category: TaskCategory.GOLD_SAUCER, priority: 5, completed: false, estimatedTime: '1分鐘' },
  { id: '5', name: 'PVP：紛爭前線', category: TaskCategory.PVP, priority: 4, completed: false, estimatedTime: '15~20分鐘' },
];

export const SUGGESTED_TASKS: Omit<Task, 'id' | 'completed'>[] = [
  // Dailies
  { name: '大師隨機任務', category: TaskCategory.ROULETTE, priority: 5, estimatedTime: '15~20分鐘' },
  { name: '討伐隨機任務', category: TaskCategory.ROULETTE, priority: 4, estimatedTime: '5分鐘' },
  { name: '團隊副本隨機', category: TaskCategory.ROULETTE, priority: 3, estimatedTime: '20分鐘' },
  { name: '主線任務隨機', category: TaskCategory.ROULETTE, priority: 4, estimatedTime: '20~30分鐘' },
  { name: '隨機任務：拾級迷宮', category: TaskCategory.ROULETTE, priority: 3, estimatedTime: '15~20分鐘' },
  { name: '委託雇員進行探險', category: TaskCategory.GATHERING, priority: 5, estimatedTime: '1~3分鐘' },
  { name: '軍團籌備 (物資納品)', category: TaskCategory.GATHERING, priority: 4, estimatedTime: '10~20分鐘' },
  { name: '每日尋寶地圖', category: TaskCategory.GATHERING, priority: 3, estimatedTime: '5分鐘' },
  
  // Weeklies
  { name: '時尚配件 (Fashion Report)', category: TaskCategory.GOLD_SAUCER, priority: 5, estimatedTime: '5分鐘' },
  { name: '芬里爾大彩票 (Jumbo Cactpot)', category: TaskCategory.GOLD_SAUCER, priority: 3, estimatedTime: '每周六 18:00 開獎' },
  { name: '庫洛的空想帳 (Wondrous Tails)', category: TaskCategory.WEEKLY, priority: 4, estimatedTime: '長週期' },
  
  // Events
  { name: '季節限定活動任務', category: TaskCategory.EVENT, priority: 5, estimatedTime: '10~30分鐘' },
  
  // PVP
  { name: '水晶衝突 (Crystalline Conflict)', category: TaskCategory.PVP, priority: 3, estimatedTime: '5~10分鐘' },
];

export const CATEGORY_ICONS: Record<TaskCategory, React.ReactNode> = {
  [TaskCategory.ROULETTE]: <Sword className="w-5 h-5" />,
  [TaskCategory.GATHERING]: <Pickaxe className="w-5 h-5" />,
  [TaskCategory.GOLD_SAUCER]: <Gamepad2 className="w-5 h-5" />,
  [TaskCategory.DAILY_TRIBE]: <Users className="w-5 h-5" />,
  [TaskCategory.WEEKLY]: <Calendar className="w-5 h-5" />,
  [TaskCategory.EVENT]: <Gift className="w-5 h-5" />,
  [TaskCategory.PVP]: <Shield className="w-5 h-5" />,
};

export const CATEGORY_COLORS: Record<TaskCategory, string> = {
  [TaskCategory.ROULETTE]: 'bg-red-200 border-red-400 text-red-800',
  [TaskCategory.GATHERING]: 'bg-green-200 border-green-400 text-green-800',
  [TaskCategory.GOLD_SAUCER]: 'bg-yellow-200 border-yellow-400 text-yellow-800',
  [TaskCategory.DAILY_TRIBE]: 'bg-blue-200 border-blue-400 text-blue-800',
  [TaskCategory.WEEKLY]: 'bg-purple-200 border-purple-400 text-purple-800',
  [TaskCategory.EVENT]: 'bg-orange-200 border-orange-400 text-orange-800',
  [TaskCategory.PVP]: 'bg-indigo-200 border-indigo-400 text-indigo-800',
};
