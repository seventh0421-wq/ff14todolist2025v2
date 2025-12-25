
import React, { useState, useEffect } from 'react';
import { NewsItem } from '../types';
import { getOfficialNews } from '../services/geminiService';
import { Newspaper, ExternalLink, RefreshCw } from 'lucide-react';

export const OfficialNews: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    const data = await getOfficialNews();
    if (data && data.length > 0) {
      setNews(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div className="bg-[#dcd0b9] p-3 pixel-border">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Newspaper className="w-4 h-4 text-brown-800" />
          <h2 className="text-base font-bold text-brown-900">官方公告</h2>
        </div>
        <button 
          onClick={fetchNews}
          disabled={loading}
          className="p-1 hover:bg-brown-200 rounded transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
        {loading ? (
          <div className="text-center py-6 font-bold text-[11px] text-brown-700 animate-pulse">
            通訊中，庫啵...
          </div>
        ) : news.length > 0 ? (
          news.map((item, idx) => (
            <a 
              key={idx}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-1.5 bg-white pixel-card hover:bg-brown-50 transition-colors"
            >
              <div className="flex justify-between items-start gap-2 mb-0.5">
                <span className="text-[9px] font-bold text-brown-400 font-mono">{item.date}</span>
                <ExternalLink className="w-2.5 h-2.5 text-brown-300" />
              </div>
              <p className="text-[11px] font-bold leading-tight text-brown-800 line-clamp-2">
                {item.title}
              </p>
            </a>
          ))
        ) : (
          <div className="text-center py-4 text-[10px] font-bold text-brown-600 italic">
            目前沒有新消息。
          </div>
        )}
      </div>
      
      <div className="mt-2 pt-1.5 border-t border-brown-300 text-center">
        <a 
          href="https://www.ffxiv.com.tw/web/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[9px] font-bold text-brown-600 hover:text-blue-600"
        >
          前往官方網站
        </a>
      </div>
    </div>
  );
};
