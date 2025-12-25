
import React from 'react';
import { HelpCircle, Info, MousePointer2, Lightbulb, AlertTriangle, Keyboard } from 'lucide-react';

export const Instructions: React.FC = () => {
  return (
    <div className="flex flex-col gap-4">
      {/* 使用說明板塊 */}
      <div className="bg-[#f5ead5] p-3 pixel-border">
        <div className="flex items-center gap-2 mb-3">
          <HelpCircle className="w-4 h-4 text-brown-800" />
          <h2 className="text-base font-bold text-brown-900">使用說明</h2>
        </div>

        <div className="space-y-3">
          <section className="space-y-2">
            <div className="flex items-start gap-2">
              <MousePointer2 className="w-4 h-4 mt-0.5 text-blue-600 flex-shrink-0" />
              <p className="text-[15px] font-bold text-brown-800 leading-tight">
                點擊任務名稱可展開備註區塊，記錄座標或掉落物。
              </p>
            </div>
            <div className="flex items-start gap-2">
              <Lightbulb className="w-4 h-4 mt-0.5 text-orange-500 flex-shrink-0" />
              <p className="text-[15px] font-bold text-brown-800 leading-tight">
                利用「效率排程」AI 功能，自動計算最佳冒險路徑。
              </p>
            </div>
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 mt-0.5 text-purple-600 flex-shrink-0" />
              <p className="text-[15px] font-bold text-brown-800 leading-tight">
                星星代表優先級，5 星為最優先完成事項。
              </p>
            </div>
          </section>

          <div className="p-2 bg-white pixel-card border-red-200">
            <div className="flex items-center gap-1.5 mb-1 text-red-600">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span className="text-[13px] font-bold">注意事項</span>
            </div>
            <p className="text-[15px] font-bold text-gray-600 leading-normal">
              ※ 花費時間僅供參考，實際所需時間會因職業、隊友狀態及排隊人數而有所變動，庫啵！
            </p>
          </div>
        </div>
      </div>

      {/* 遊戲小撇步板塊 */}
      <div className="bg-[#e0f2fe] p-3 pixel-border">
        <div className="flex items-center gap-2 mb-3">
          <Keyboard className="w-4 h-4 text-blue-800" />
          <h2 className="text-xl font-bold text-blue-900">遊戲小撇步</h2>
        </div>
        <div className="space-y-2">
          <div className="p-2 bg-white/80 pixel-card border-blue-100">
            <p className="text-[15px] font-bold text-blue-900 leading-tight">
              • 按下 <span className="underline decoration-blue-400">CTRL+U</span> 可快速確認任務情報、蠻族與理符進度。
            </p>
          </div>
          <div className="p-2 bg-white/80 pixel-card border-blue-100">
            <p className="text-[15px] font-bold text-blue-900 leading-tight">
              • 按下 <span className="underline decoration-blue-400">J</span> 開啟任務日誌，確認當前接取的支線任務。
            </p>
          </div>
          <div className="p-2 bg-white/80 pixel-card border-blue-100">
            <p className="text-[15px] font-bold text-blue-900 leading-tight">
              • 按下 <span className="underline decoration-blue-400">N</span> 開啟製作筆記。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
