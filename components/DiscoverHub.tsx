
import React from 'react';
import { Search, Compass, Map, Radio, Star, ArrowUpRight, Plus, Users, Play, ImageIcon, Heart, Zap, Eye } from 'lucide-react';
import { User, Pulse } from '../types';

interface DiscoverHubProps {
  mockUsers: User[];
  following: Set<string>;
  onFollow: (id: string) => void;
  onProfileClick: (userId: string) => void;
  theme: 'dark' | 'light';
  pulses?: Pulse[];
}

export default function DiscoverHub({ mockUsers, following, onFollow, onProfileClick, theme, pulses = [] }: DiscoverHubProps) {
  // Categorize content
  const vlogs = pulses.filter(p => p.contentType === 'video');
  const moments = pulses.filter(p => p.contentType !== 'video' && p.content !== null);

  return (
    <div className="space-y-20 animate-in fade-in duration-700 pb-24">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
        <div>
          <h1 className={`text-6xl font-black tracking-tighter mb-2 italic uppercase leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Discover</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px] ml-1">Decoding the Campus Pulse</p>
        </div>
        <div className={`flex items-center gap-4 px-6 py-3 rounded-full border shadow-lg ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200'}`}>
          <Search className="w-5 h-5 text-indigo-500" />
          <input type="text" placeholder="Search campus..." className="bg-transparent border-none outline-none text-sm font-black uppercase tracking-widest text-slate-500 w-40" />
        </div>
      </div>

      {/* High-Impact Vlogs Section */}
      <section className="space-y-10">
        <div className="flex items-center justify-between px-2">
           <div className="flex items-center gap-4">
              <div className="p-3 bg-rose-500 rounded-2xl shadow-xl shadow-rose-500/20">
                <Play className="w-6 h-6 text-white fill-white" />
              </div>
              <h3 className={`text-3xl font-black tracking-tight uppercase italic leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Campus Vlogs</h3>
           </div>
           <button className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-500 hover:text-indigo-400 transition-colors">Neural Stream</button>
        </div>
        <div className="flex gap-8 overflow-x-auto no-scrollbar pb-6 px-2">
           {vlogs.length > 0 ? vlogs.map(v => (
             <div key={v.id} onClick={() => onProfileClick(v.authorId)} className="min-w-[240px] md:min-w-[320px] aspect-[9/16] rounded-[4rem] overflow-hidden relative group cursor-pointer bg-black border border-white/5 shadow-2xl">
                <video src={v.content!} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex flex-col justify-end p-8">
                   <div className="flex items-center gap-3 mb-4">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${v.authorHandle}`} className="w-8 h-8 rounded-xl border-2 border-white/10" alt="" />
                      <span className="text-[10px] font-black text-white uppercase tracking-widest">@{v.authorHandle}</span>
                   </div>
                   <p className="text-white text-sm font-black tracking-tight line-clamp-2 leading-snug">{v.caption}</p>
                   <div className="flex items-center gap-4 mt-4 text-[9px] font-black text-white/60 uppercase tracking-widest">
                     <span className="flex items-center gap-1.5"><Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" /> {v.likes?.length || 0}</span>
                     <span className="flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" /> {v.views?.length || 0}</span>
                   </div>
                </div>
                <div className="absolute top-8 right-8 p-4 bg-black/40 backdrop-blur-2xl rounded-[2rem] border border-white/10">
                   <Zap className="w-5 h-5 text-indigo-400 fill-indigo-400" />
                </div>
             </div>
           )) : (
             [...Array(3)].map((_, i) => (
               <div key={i} className="min-w-[240px] aspect-[9/16] rounded-[4rem] bg-white/5 border border-dashed border-white/10 flex flex-col items-center justify-center text-slate-700">
                  <Play className="w-10 h-10 opacity-20 mb-4" />
                  <span className="text-[9px] font-black uppercase tracking-[0.4em]">Empty Frequency</span>
               </div>
             ))
           )}
        </div>
      </section>

      {/* Directory Section */}
      <section className="space-y-10">
        <div className="flex items-center gap-4 px-2">
           <div className="p-3 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-600/20">
             <Users className="w-6 h-6 text-white" />
           </div>
           <h3 className={`text-3xl font-black tracking-tight uppercase italic leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Human Registry</h3>
        </div>
        <div className="flex gap-8 overflow-x-auto no-scrollbar pb-6 px-2">
           {mockUsers.map(u => (
             <div key={u.id} className={`min-w-[220px] border rounded-[3.5rem] p-10 flex flex-col items-center text-center space-y-6 hover:border-indigo-500/30 transition-all shadow-4xl group cursor-pointer ${theme === 'dark' ? 'bg-[#111] border-white/5' : 'bg-white border-slate-200'}`} onClick={() => onProfileClick(u.id)}>
                <div className="relative">
                  <img src={u.avatar} className="w-24 h-24 rounded-[2rem] shadow-2xl group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 border-4 border-white/5" alt="" />
                  <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-[#0a0a0a]"></div>
                </div>
                <div>
                   <p className={`text-lg font-black tracking-tight leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{u.name}</p>
                   <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2">@{u.handle}</p>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); onFollow(u.id); }}
                  className={`w-full py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all ${following.has(u.id) ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20' : 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30 hover:scale-105 active:scale-95'}`}
                >
                  {following.has(u.id) ? 'Following' : 'Connect'}
                </button>
             </div>
           ))}
        </div>
      </section>

      {/* Moments Grid */}
      <section className="space-y-10">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-4">
             <div className="p-3 bg-emerald-500 rounded-2xl shadow-xl shadow-emerald-500/20">
               <Compass className="w-6 h-6 text-white" />
             </div>
             <h3 className={`text-3xl font-black tracking-tight uppercase italic leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Moments</h3>
          </div>
          <ImageIcon className="text-slate-700 w-8 h-8" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-2">
           {moments.length > 0 ? moments.map(p => (
             <div key={p.id} onClick={() => onProfileClick(p.authorId)} className="aspect-square rounded-[3rem] overflow-hidden relative group cursor-pointer border border-white/5 shadow-2xl">
                <img src={p.content!} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                   <div className="flex items-center gap-6 text-white font-black text-sm uppercase tracking-widest">
                      <span className="flex items-center gap-2"><Heart className="w-5 h-5 fill-rose-500 text-rose-500" /> {p.likes?.length || 0}</span>
                      <span className="flex items-center gap-2"><Zap className="w-5 h-5 fill-indigo-500 text-indigo-500" /> {p.comments?.length || 0}</span>
                   </div>
                </div>
             </div>
           )) : (
             [...Array(4)].map((_, i) => (
               <div key={i} className={`aspect-square rounded-[3rem] animate-pulse ${theme === 'dark' ? 'bg-white/5' : 'bg-slate-200'}`}></div>
             ))
           )}
        </div>
      </section>
    </div>
  );
}
