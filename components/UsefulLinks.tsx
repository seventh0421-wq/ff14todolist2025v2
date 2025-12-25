
import React from 'react';
import { ExternalLink, Link2 } from 'lucide-react';

export const UsefulLinks: React.FC = () => {
  const links = [
    {
      name: '最终幻想XIV中文维基(灰机)',
      url: 'https://ff14.huijiwiki.com/wiki/%E9%A6%96%E9%A1%B5'
    },
    {
      name: 'FF14巴哈姆特哈拉版',
      url: 'https://forum.gamer.com.tw/B.php?bsn=17608&gosn=27553'
    },
    {
      name: '仙人微彩小工具',
      url: 'https://forum.gamer.com.tw/C.php?bsn=17608&snA=27588&tnum=2'
    }
  ];

  return (
    <div className="bg-[#e7d9c1] p-3 pixel-border">
      <div className="flex items-center gap-2 mb-2">
        <Link2 className="w-4 h-4 text-brown-800" />
        <h2 className="text-base font-bold text-brown-900">好用連結</h2>
      </div>
      <div className="space-y-1.5">
        {links.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-1.5 bg-white pixel-card hover:bg-brown-50 transition-colors group"
          >
            <span className="text-[11px] font-bold text-brown-800 group-hover:text-blue-700 transition-colors">
              {link.name}
            </span>
            <ExternalLink className="w-2.5 h-2.5 text-brown-400 group-hover:text-blue-500" />
          </a>
        ))}
      </div>
    </div>
  );
};
