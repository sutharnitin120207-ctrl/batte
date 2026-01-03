
import React, { useState } from 'react';
import { 
  Settings, 
  Grid, 
  Play, 
  Bookmark, 
  Edit3,
  UserPlus,
  MoreVertical,
  Link as LinkIcon,
  // Fix: Added missing Plus icon
  Plus
} from 'lucide-react';
import { User } from '../types';

export default function ProfileModule({ user }: { user: User }) {
  const [activeTab, setActiveTab] = useState('posts');

  return (
    <div className="max-w-screen-md mx-auto pb-20 md:pb-6">
      <div className="px-4 py-8 space-y-10">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
          <div className="shrink-0 relative group cursor-pointer">
            <div className="w-24 h-24 md:w-36 md:h-36 rounded-full p-1 bg-gradient-to-tr from-amber-400 via-fuchsia-500 to-indigo-600">
              <img src={user.avatar} className="w-full h-full rounded-full border-4 border-white object-cover" alt="Profile" />
            </div>
          </div>

          <div className="flex-1 space-y-6 w-full">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <h2 className="text-2xl font-medium text-slate-900">{user.name.toLowerCase().replace(' ', '_')}</h2>
              <div className="flex gap-2 justify-center md:justify-start">
                <button className="bg-slate-100 hover:bg-slate-200 px-6 py-2 rounded-xl text-sm font-bold transition-all">Edit Profile</button>
                <button className="bg-slate-100 hover:bg-slate-200 p-2 rounded-xl transition-all"><Settings className="w-5 h-5" /></button>
              </div>
            </div>

            <div className="flex justify-center md:justify-start gap-8 md:gap-12">
              <div className="flex flex-col md:flex-row items-center gap-1.5"><span className="font-black text-lg">124</span> <span className="text-slate-500 text-sm font-medium">posts</span></div>
              <div className="flex flex-col md:flex-row items-center gap-1.5 cursor-pointer"><span className="font-black text-lg">5k</span> <span className="text-slate-500 text-sm font-medium">followers</span></div>
              <div className="flex flex-col md:flex-row items-center gap-1.5 cursor-pointer"><span className="font-black text-lg">842</span> <span className="text-slate-500 text-sm font-medium">following</span></div>
            </div>

            <div className="space-y-1">
              <h3 className="font-black text-slate-900">{user.name}</h3>
              <p className="text-sm text-slate-600 font-medium">🎓 {user.major} Class of 2026</p>
              <p className="text-sm text-slate-800 leading-relaxed font-medium">Life at campus is a movie 🎬 | CS Geek | Coffee Addict ☕️</p>
              <div className="flex items-center gap-1.5 text-indigo-600 font-bold text-sm">
                <LinkIcon className="w-3 h-3" />
                <a href="#" className="hover:underline">baate.me/{user.name.toLowerCase()}</a>
              </div>
            </div>
          </div>
        </header>

        {/* Action Highlights (Instagram Style) */}
        <div className="flex gap-6 overflow-x-auto no-scrollbar">
          {['Nightlife', 'Labs', 'Grad 24', 'Food'].map((h, i) => (
            <div key={i} className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group">
              <div className="w-16 h-16 rounded-full border border-slate-100 bg-slate-50 flex items-center justify-center p-0.5 group-hover:bg-slate-100 transition-colors">
                 <img src={`https://picsum.photos/seed/highlight${i}/150/150`} className="w-full h-full rounded-full object-cover" alt="" />
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{h}</span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-300 group-hover:border-slate-400 group-hover:text-slate-400 transition-colors">
               <Plus className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">New</span>
          </div>
        </div>

        {/* Profile Tabs */}
        <div className="border-t border-slate-100 pt-1">
          <div className="flex justify-center gap-16">
            <button onClick={() => setActiveTab('posts')} className={`flex items-center gap-2 py-4 border-t-2 transition-all text-xs font-black uppercase tracking-widest ${activeTab === 'posts' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}`}>
              <Grid className="w-4 h-4" /> Posts
            </button>
            <button onClick={() => setActiveTab('reels')} className={`flex items-center gap-2 py-4 border-t-2 transition-all text-xs font-black uppercase tracking-widest ${activeTab === 'reels' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}`}>
              <Play className="w-4 h-4" /> Reels
            </button>
            <button onClick={() => setActiveTab('saved')} className={`flex items-center gap-2 py-4 border-t-2 transition-all text-xs font-black uppercase tracking-widest ${activeTab === 'saved' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-400'}`}>
              <Bookmark className="w-4 h-4" /> Saved
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1 md:gap-2 mt-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="aspect-square bg-slate-100 relative group cursor-pointer overflow-hidden rounded-md">
                <img src={`https://picsum.photos/seed/profile${i + 10}/400/400`} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt="" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
