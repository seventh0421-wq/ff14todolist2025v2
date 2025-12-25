
import React, { useState, useEffect } from 'react';
import { Clock as ClockIcon, Timer } from 'lucide-react';

export const Clock: React.FC = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    const ss = String(date.getSeconds()).padStart(2, '0');
    return `${y}/${m}/${d} ${hh}:${mm}:${ss}`;
  };

  const getCountdown = () => {
    const resetHour = 23;
    const target = new Date(now);
    target.setHours(resetHour, 0, 0, 0);

    // If current time is past 11 PM, target is 11 PM tomorrow
    if (now.getTime() >= target.getTime()) {
      target.setDate(target.getDate() + 1);
    }

    const diff = target.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
      <div className="flex items-center gap-2 bg-white px-4 py-2 pixel-border">
        <ClockIcon className="w-4 h-4 text-brown-600" />
        <span className="font-bold text-sm">當前時間:</span>
        <span className="clock-display text-xs font-mono">{formatTime(now)}</span>
      </div>
      <div className="flex items-center gap-2 bg-white px-4 py-2 pixel-border border-red-200">
        <Timer className="w-4 h-4 text-red-600" />
        <span className="font-bold text-sm text-red-800">重置倒數:</span>
        <span className="clock-display text-xs font-mono !text-red-400 !shadow-red-900/50 !text-shadow-[0_0_5px_rgba(255,0,0,0.5)]">
          {getCountdown()}
        </span>
      </div>
    </div>
  );
};
