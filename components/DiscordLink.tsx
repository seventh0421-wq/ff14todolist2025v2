
import React from 'react';

export const DiscordLink: React.FC = () => {
  return (
    <div className="relative group">
      <a
        href="https://discord.gg/WabUN7Chhc"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 bg-[#5865F2] pixel-btn border-b-4 border-r-4 border-[#3c45a5] rounded transition-transform active:scale-95"
      >
        <svg 
          viewBox="0 0 127.14 96.36" 
          className="w-6 h-6 fill-white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.71,32.65-1.82,56.6.4,80.21a105.73,105.73,0,0,0,32.17,16.15,77.7,77.7,0,0,0,6.89-11.11,68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1,105.25,105.25,0,0,0,32.19-16.14c2.72-27.22-4.76-50.84-20.73-72.14ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
        </svg>
      </a>
      
      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 hidden group-hover:block z-50 pointer-events-none">
        <div className="bg-[#3e2723] text-white text-[10px] font-bold px-3 py-2 rounded pixel-border whitespace-nowrap shadow-lg">
          奧汀FC-金碟幼兒園
          {/* Arrow */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-[#3e2723]"></div>
        </div>
      </div>
    </div>
  );
};
