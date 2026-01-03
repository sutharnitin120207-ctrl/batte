
import React from 'react';
import { Search, Play, Heart, MessageCircle } from 'lucide-react';

export default function Explore() {
  return (
    <div className="px-4 pb-20 md:pb-6 space-y-6">
      <div className="bg-slate-100 p-3 rounded-2xl flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400" />
        <input type="text" placeholder="Explore campus moments..." className="bg-transparent border-none outline-none w-full text-sm font-bold" />
      </div>

      <div className="grid grid-cols-3 gap-1 md:gap-4">
        {[...Array(15)].map((_, i) => (
          <div key={i} className={`relative aspect-square group cursor-pointer overflow-hidden rounded-xl ${i % 7 === 0 ? 'col-span-2 row-span-2' : ''}`}>
            <img src={`https://picsum.photos/seed/explore${i}/500/500`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Explore content" />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-black">
              <div className="flex items-center gap-1"><Heart className="w-5 h-5 fill-white" /> <span>{Math.floor(Math.random() * 999)}</span></div>
              <div className="flex items-center gap-1"><MessageCircle className="w-5 h-5 fill-white" /> <span>{Math.floor(Math.random() * 99)}</span></div>
            </div>
            {i % 4 === 0 && (
              <div className="absolute top-2 right-2 text-white">
                <Play className="w-4 h-4 fill-white" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
