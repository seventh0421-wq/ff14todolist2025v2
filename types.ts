
export enum TaskCategory {
  ROULETTE = '副本/隨機',
  GATHERING = '採集/製作',
  GOLD_SAUCER = '金碟遊樂場',
  DAILY_TRIBE = '每日/蠻族',
  WEEKLY = '每周/其他',
  EVENT = '限時活動',
  PVP = 'PVP對戰'
}

export interface Task {
  id: string;
  name: string;
  category: TaskCategory;
  priority: number; // 1 to 5 stars
  completed: boolean;
  notes?: string;
  estimatedTime?: string;
}

export interface NewsItem {
  title: string;
  date: string;
  url: string;
}

export interface UserProgress {
  tasks: Task[];
  lastReset: string;
}
