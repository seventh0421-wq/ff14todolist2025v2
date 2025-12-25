
import React, { useState, useEffect, useCallback } from 'react';
import { Task, TaskCategory } from './types';
import { DEFAULT_TASKS } from './constants';
import { CategorySection } from './components/CategorySection';
import { SuggestionHub } from './components/SuggestionHub';
import { Clock } from './components/Clock';
import { OfficialNews } from './components/OfficialNews';
import { UsefulLinks } from './components/UsefulLinks';
import { DiscordLink } from './components/DiscordLink';
import { Instructions } from './components/Instructions';
import { getAIAdvice, getTaskStrategy, StrategyStep } from './services/geminiService';
import { playAddSound, playCompleteSound, playDeleteSound, playToggleOffSound, setMuted as setSoundMuted } from './services/soundService';
import { Plus, RotateCcw, Sparkles, AlertCircle, ListChecks, ChevronDown, ChevronUp, Zap, X, Volume2, VolumeX, Timer, Info } from 'lucide-react';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskName, setNewTaskName] = useState('');
  const [newEstimatedTime, setNewEstimatedTime] = useState('');
  const [newCategory, setNewCategory] = useState<TaskCategory>(TaskCategory.ROULETTE);
  const [newPriority, setNewPriority] = useState(3);
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [strategy, setStrategy] = useState<StrategyStep[] | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isStrategyLoading, setIsStrategyLoading] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);

  // 計算最近一次 23:00 的時間戳
  const getLastResetThreshold = (date: Date) => {
    const r = new Date(date);
    r.setHours(23, 0, 0, 0);
    // 如果現在還沒到今天的 23:00，那最近的一次重製是昨天的 23:00
    if (date.getHours() < 23) {
      r.setDate(r.getDate() - 1);
    }
    return r.getTime();
  };

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('ff14_tasks');
    const savedMute = localStorage.getItem('ff14_muted');
    const lastResetStr = localStorage.getItem('ff14_last_reset_timestamp');
    
    const now = new Date();
    const threshold = getLastResetThreshold(now);
    const lastResetTimestamp = lastResetStr ? parseInt(lastResetStr) : 0;

    let initialTasks = DEFAULT_TASKS;

    if (saved) {
      try {
        let loadedTasks = JSON.parse(saved);
        
        // 自動重製邏輯：如果上次紀錄的重製時間早於當前的重製閾值，表示已經跨過 23:00
        if (lastResetTimestamp < threshold) {
          loadedTasks = loadedTasks.map((t: Task) => ({ ...t, completed: false }));
          localStorage.setItem('ff14_last_reset_timestamp', threshold.toString());
          console.log("偵測到新的一天，已自動重製任務進度，庫啵！");
        }
        
        initialTasks = loadedTasks;
      } catch (e) {
        console.error("解析存檔失敗:", e);
      }
    } else {
      // 首次使用，設定重製時間
      localStorage.setItem('ff14_last_reset_timestamp', threshold.toString());
    }

    setTasks(initialTasks);

    if (savedMute !== null) {
      const muted = JSON.parse(savedMute);
      setIsMuted(muted);
      setSoundMuted(muted);
    }

    setIsInitialLoad(false);
  }, []);

  // Save to local storage
  useEffect(() => {
    if (!isInitialLoad) {
      localStorage.setItem('ff14_tasks', JSON.stringify(tasks));
    }
  }, [tasks, isInitialLoad]);

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    setSoundMuted(nextMute);
    localStorage.setItem('ff14_muted', JSON.stringify(nextMute));
  };

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const newStatus = !t.completed;
        if (newStatus) playCompleteSound();
        else playToggleOffSound();
        return { ...t, completed: newStatus };
      }
      return t;
    }));
  }, []);

  const deleteTask = useCallback((id: string) => {
    playDeleteSound();
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const updateTaskNotes = useCallback((id: string, notes: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, notes } : t));
  }, []);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskName.trim()) return;
    
    playAddSound();
    const newTask: Task = {
      id: Date.now().toString(),
      name: newTaskName,
      category: newCategory,
      priority: newPriority,
      completed: false,
      estimatedTime: newEstimatedTime.trim() || undefined
    };
    
    setTasks(prev => [newTask, ...prev]);
    setNewTaskName('');
    setNewEstimatedTime('');
  };

  const addSuggestedTask = (suggestion: Omit<Task, 'id' | 'completed'>) => {
    playAddSound();
    const newTask: Task = {
      ...suggestion,
      id: Date.now().toString(),
      completed: false
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const resetAll = () => {
    if (window.confirm('要重置所有任務進度嗎，庫啵？')) {
      playDeleteSound();
      setTasks(prev => prev.map(t => ({ ...t, completed: false })));
      // 手動重製也更新時間戳，避免重新整理後又被自動重製邏輯觸發
      localStorage.setItem('ff14_last_reset_timestamp', getLastResetThreshold(new Date()).toString());
    }
  };

  const fetchAIAdvice = async () => {
    setIsAiLoading(true);
    setAiAdvice(null);
    const advice = await getAIAdvice(tasks);
    setAiAdvice(advice || "今天也請加油哦！");
    setIsAiLoading(false);
  };

  const fetchStrategy = async () => {
    if (tasks.filter(t => !t.completed).length === 0) {
      alert("目前沒有未完成的任務，庫啵！");
      return;
    }
    setIsStrategyLoading(true);
    setStrategy(null);
    const result = await getTaskStrategy(tasks);
    setStrategy(result);
    setIsStrategyLoading(false);
  };

  const categories = Object.values(TaskCategory);
  const existingTaskNames = tasks.map(t => t.name);

  return (
    <div className="min-h-screen pb-20 max-w-7xl mx-auto px-4 pt-4 md:pt-8">
      {/* Disclaimer Modal */}
      {isDisclaimerOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white/95 pixel-border max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 relative shadow-2xl">
            <button 
              onClick={() => setIsDisclaimerOpen(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 pixel-border border-gray-200"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
            <h2 className="text-xl font-bold mb-4 border-b-4 border-brown-200 pb-2">FF14 TO DO LIST - 免責聲明</h2>
            <p className="text-xs font-bold text-gray-500 mb-4">版本日期： 2025年12月25日</p>
            <div className="space-y-4 text-sm font-bold text-brown-800 leading-relaxed">
              <p>在使用FF14 TO DO LIST（以下簡稱「本工具」）之前，請務必詳細閱讀以下免責聲明。當您開始使用本工具，即表示您已閱讀、理解並同意接受本聲明的所有內容。</p>
              
              <section>
                <h3 className="font-bold text-brown-900 border-l-4 border-blue-400 pl-2 mb-1">1. 非官方聲明 (Unofficial Status)</h3>
                <p>本工具是由玩家社群開發的第三方輔助軟體/網頁，與 SQUARE ENIX CO., LTD.（史克威爾艾尼克斯）及其子公司、關聯公司沒有任何官方關係。本工具未經 SQUARE ENIX 授權、認可或贊助。</p>
              </section>

              <section>
                <h3 className="font-bold text-brown-900 border-l-4 border-red-400 pl-2 mb-1">2. 版權歸屬 (Copyrights)</h3>
                <p>本工具內所使用的所有遊戲相關名稱、圖像、圖標、音樂、數據及其他素材，其版權與商標權均歸 SQUARE ENIX CO., LTD. 所有。本工具僅將其用於資訊展示與輔助功能，無意侵犯版權。</p>
                <p className="text-xs mt-1 text-gray-600 italic">FINAL FANTASY is a registered trademark of Square Enix Holdings Co., Ltd.</p>
                <p className="text-xs text-gray-600 italic">© SQUARE ENIX CO., LTD. All Rights Reserved.</p>
              </section>

              <section>
                <h3 className="font-bold text-brown-900 border-l-4 border-green-400 pl-2 mb-1">3. 工具性質</h3>
                <p>本工具不讀取、不修改遊戲記憶體與封包，僅作為外部參考資料使用。</p>
              </section>

              <section>
                <h3 className="font-bold text-brown-900 border-l-4 border-yellow-400 pl-2 mb-1">4. 軟體準確性與維護</h3>
                <p>本工具按「現狀」（As-Is）提供，開發者不保證本工具的內容絕對準確、無誤或隨時更新（例如遊戲版本更新後導致的數據偏差）。</p>
                <p>開發者保留隨時修改、暫聽或終止本工具服務的權利，且無需事先通知。</p>
                <p>對於因軟體錯誤（Bug）、數據丟失或不兼容造成的任何損失，開發者不承擔法律責任。</p>
              </section>

              <section>
                <h3 className="font-bold text-brown-900 border-l-4 border-purple-400 pl-2 mb-1">5. 隱私權政策 (Privacy)</h3>
                <p>本工具所有數據皆儲存於使用者本地設備中，開發者不會收集、上傳或儲存您的遊戲帳號密碼或任何個人敏感資訊。</p>
              </section>
            </div>
            <button 
              onClick={() => setIsDisclaimerOpen(false)}
              className="w-full mt-6 bg-brown-600 text-white py-2 pixel-btn border-b-4 border-brown-900 font-bold hover:bg-brown-700 transition-colors"
            >
              已閱讀並同意
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="text-center mb-6 relative">
        <div className="inline-block p-3 md:p-4 bg-white/90 pixel-border mb-4 relative shadow-lg">
          {/* Top Left Controls */}
          <div className="absolute -left-12 top-0 flex flex-col gap-2 hidden lg:flex">
            <button 
              onClick={toggleMute}
              className="p-2 bg-white pixel-border hover:bg-gray-100 transition-colors shadow"
              title={isMuted ? "取消靜音" : "靜音"}
            >
              {isMuted ? <VolumeX className="w-5 h-5 text-red-500" /> : <Volume2 className="w-5 h-5 text-brown-600" />}
            </button>
          </div>

          <div className="absolute -right-16 top-1/2 -translate-y-1/2 hidden md:block">
            <DiscordLink />
          </div>
          
          <h1 className="text-xl md:text-3xl font-bold pixel-font text-brown-800 mb-2 flex items-center justify-center gap-4">
             FF14 TO DO LIST
          </h1>
          <p className="text-gray-600 font-bold text-xs md:text-base">冒險者專用每日清單 — 今日也要全力以赴庫啵！</p>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex flex-wrap justify-center items-center gap-4 mb-4">
          <button 
            onClick={toggleMute}
            className="p-3 bg-white pixel-border hover:bg-gray-100 transition-colors shadow"
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-red-500" /> : <Volume2 className="w-5 h-5 text-brown-600" />}
          </button>
          <DiscordLink />
        </div>

        <Clock />
        
        <div className="flex justify-center flex-wrap gap-2 md:gap-3 mt-4">
          <div className="bg-white/90 px-3 py-1.5 pixel-border border-brown-300 font-bold text-xs md:text-sm flex items-center text-brown-700 shadow-sm">
             <ListChecks className="w-4 h-4 mr-1 text-green-600" />
             總進度: {tasks.filter(t => t.completed).length} / {tasks.length}
          </div>
          <button 
            onClick={resetAll}
            className="bg-white px-3 py-1.5 pixel-btn pixel-card text-red-600 font-bold flex items-center gap-2 hover:bg-red-50 text-xs md:text-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" /> 每日重置
          </button>
          <button 
            onClick={fetchAIAdvice}
            disabled={isAiLoading}
            className="bg-purple-600 text-white px-3 py-1.5 pixel-btn border-b-4 border-purple-900 border-r-4 rounded font-bold flex items-center gap-2 disabled:opacity-50 text-xs md:text-sm shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5" /> 導師短評
          </button>
          <button 
            onClick={fetchStrategy}
            disabled={isStrategyLoading}
            className="bg-blue-600 text-white px-3 py-1.5 pixel-btn border-b-4 border-blue-900 border-r-4 rounded font-bold flex items-center gap-2 disabled:opacity-50 text-xs md:text-sm shadow-md"
          >
            <Zap className="w-3.5 h-3.5" /> 效率排程
          </button>
          <button 
            onClick={() => setShowSuggestions(!showSuggestions)}
            className="bg-orange-500 text-white px-3 py-1.5 pixel-btn border-b-4 border-orange-900 border-r-4 rounded font-bold flex items-center gap-2 text-xs md:text-sm shadow-md"
          >
            <ListChecks className="w-3.5 h-3.5" /> {showSuggestions ? '隱藏指南' : '推薦指南'}
            {showSuggestions ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Instructions & Tips */}
        <div className="lg:col-span-3 order-2 lg:order-1 space-y-4">
          <Instructions />
        </div>

        {/* Main Section: Suggestions and Tasks */}
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-4 md:space-y-6">
          {/* AI Strategy Display */}
          {(strategy || isStrategyLoading) && (
            <div className="p-4 bg-blue-50 border-4 border-blue-200 rounded relative shadow-inner">
               <button onClick={() => setStrategy(null)} className="absolute top-2 right-2 p-1 hover:bg-blue-100 rounded">
                <X className="w-4 h-4 text-blue-500" />
              </button>
              <div className="absolute -top-3 left-6 bg-blue-600 text-white px-2 py-0.5 text-[10px] font-bold rounded">
                最佳排程建議
              </div>
              {isStrategyLoading ? (
                <div className="flex items-center gap-3 text-blue-800 text-sm py-2 font-bold">
                  <div className="animate-spin text-blue-500 text-lg">⚙️</div>
                  正在計算最有效率的冒險路徑，庫啵...
                </div>
              ) : (
                <div className="space-y-3 mt-2">
                  <p className="text-xs font-bold text-blue-700 italic mb-2">根據當前進度與機制建議順序：</p>
                  <div className="grid grid-cols-1 gap-2">
                    {strategy?.map((step, i) => (
                      <div key={i} className="flex gap-2 p-2 bg-white pixel-border border-blue-100 items-start shadow-sm">
                        <span className="flex-shrink-0 w-5 h-5 bg-blue-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                          {i + 1}
                        </span>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-gray-800">{step.taskName}</span>
                          <span className="text-[10px] text-gray-500 leading-tight">{step.reason}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* AI Advice Display */}
          {(aiAdvice || isAiLoading) && (
            <div className="p-3 md:p-4 bg-purple-50 border-4 border-purple-200 rounded relative shadow-inner">
               <button onClick={() => setAiAdvice(null)} className="absolute top-2 right-2 p-1 hover:bg-purple-100 rounded">
                <X className="w-4 h-4 text-purple-500" />
              </button>
              <div className="absolute -top-3 left-6 bg-purple-600 text-white px-2 py-0.5 text-[10px] font-bold rounded">
                導師短評
              </div>
              {isAiLoading ? (
                <div className="flex items-center gap-3 text-purple-800 text-sm font-bold">
                  <div className="animate-bounce text-lg">💭</div>
                  正在思考建議中，庫啵...
                </div>
              ) : (
                <div className="text-purple-900 whitespace-pre-wrap leading-relaxed italic font-bold text-sm">
                  {aiAdvice}
                </div>
              )}
            </div>
          )}

          {/* Suggestions Section */}
          {showSuggestions && (
            <SuggestionHub existingTaskNames={existingTaskNames} onAdd={addSuggestedTask} />
          )}

          {/* Task Form */}
          <form onSubmit={addTask} className="bg-white/90 p-4 md:p-6 pixel-border shadow-md">
            <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
              <Plus className="w-4 h-4" /> 新增冒險事項
            </h2>
            <div className="grid grid-cols-1 gap-3">
              <input 
                type="text"
                value={newTaskName}
                onChange={(e) => setNewTaskName(e.target.value)}
                placeholder="任務名稱 (如: 練級隨機)"
                className="w-full p-2 border-2 border-gray-300 focus:border-blue-500 outline-none font-bold placeholder:font-normal text-sm shadow-inner"
              />
              <div className="flex flex-wrap md:flex-nowrap gap-2">
                <div className="relative flex-1 min-w-[150px]">
                  <input 
                    type="text"
                    value={newEstimatedTime}
                    onChange={(e) => setNewEstimatedTime(e.target.value)}
                    placeholder="花費時間 (如: 15分鐘)"
                    className="w-full p-2 border-2 border-gray-300 focus:border-blue-500 outline-none font-bold placeholder:font-normal text-sm pl-8 shadow-inner"
                  />
                  <Timer className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
                <select 
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as TaskCategory)}
                  className="flex-1 min-w-[120px] p-2 border-2 border-gray-300 outline-none font-bold bg-white text-sm shadow-sm"
                >
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(parseInt(e.target.value))}
                  className="w-20 p-2 border-2 border-gray-300 outline-none font-bold bg-white text-sm shadow-sm"
                >
                  {[1,2,3,4,5].map(v => <option key={v} value={v}>{v}⭐</option>)}
                </select>
              </div>
            </div>
            <button 
              type="submit"
              className="w-full mt-3 bg-blue-500 text-white py-2 pixel-btn border-b-4 border-blue-900 font-bold text-base hover:bg-blue-600 shadow-md transition-all active:translate-y-1 active:border-b-0"
            >
              加入清單
            </button>
          </form>

          {/* Task Lists */}
          <div className="space-y-4">
            {categories.map(cat => (
              <CategorySection 
                key={cat}
                category={cat}
                tasks={tasks.filter(t => t.category === cat)}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onUpdateNotes={updateTaskNotes}
              />
            ))}
          </div>

          {tasks.length === 0 && (
            <div className="text-center py-10 md:py-20 opacity-50 flex flex-col items-center">
              <AlertCircle className="w-10 h-10 mb-2" />
              <p className="font-bold text-sm">清單空空如也，庫啵！快去冒險吧！</p>
            </div>
          )}
        </div>

        {/* Side Section: Official News & Links (Right) */}
        <div className="lg:col-span-3 order-3 space-y-4">
          <OfficialNews />
          <UsefulLinks />
          
          {/* Footer content moved to right side below Useful Links */}
          <div className="bg-[#e7d9c1] p-3 pixel-border space-y-4">
            <div className="space-y-1">
              <p className="font-bold text-brown-800 text-xs">作者: 奧汀@煙蘿</p>
              <p className="font-bold text-gray-600 text-[10px] leading-tight">
                製作僅提供給FF14玩家方便記錄，如有任何問題請聯繫遊戲內或DC: nanaki8449
              </p>
            </div>
            
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => setIsDisclaimerOpen(true)}
                className="flex items-center justify-center gap-1.5 px-3 py-1 bg-white/80 pixel-border border-gray-300 text-gray-500 hover:text-brown-700 font-bold text-[10px] transition-colors shadow-sm"
              >
                <Info className="w-3 h-3" /> 免責聲明
              </button>
              <p className="font-bold text-[10px] text-gray-400 text-center">© 2025 Eorzea Planner</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
