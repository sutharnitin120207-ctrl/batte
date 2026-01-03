
import React, { useState } from 'react';
import { Users, Globe, Lock, Shield, ArrowRight, Zap, Flame, Plus, Layers, X, Globe2, ShieldCheck } from 'lucide-react';
import { Circle } from '../types';

interface CampusCirclesProps {
  circles: Circle[];
  setCircles: React.Dispatch<React.SetStateAction<Circle[]>>;
  // Added theme prop to fix type error in App.tsx
  theme: 'dark' | 'light';
}

// Fixed: Destructured theme prop
export default function CampusCircles({ circles, setCircles, theme }: CampusCirclesProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCircle, setNewCircle] = useState({ name: '', type: 'Public' as 'Public' | 'Private', description: '' });

  const handleCreate = () => {
    if (!newCircle.name.trim()) return;
    const circle: Circle = {
      id: Math.random().toString(36).substr(2, 9),
      name: newCircle.name,
      members: 1,
      type: newCircle.type,
      description: newCircle.description
    };
    setCircles([circle, ...circles]);
    setNewCircle({ name: '', type: 'Public', description: '' });
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-5xl font-black tracking-tighter italic uppercase leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Circles</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px] mt-2">Design Your Community</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className={`p-5 rounded-3xl transition-all shadow-xl ${theme === 'dark' ? 'bg-white text-black hover:bg-indigo-600 hover:text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {circles.length === 0 ? (
          <div className={`md:col-span-full flex flex-col items-center justify-center py-20 rounded-[48px] border space-y-6 shadow-3xl ${theme === 'dark' ? 'bg-[#111] border-white/5' : 'bg-white border-slate-200'}`}>
            <div className={`w-20 h-20 rounded-3xl flex items-center justify-center ${theme === 'dark' ? 'bg-white/5' : 'bg-slate-50'}`}>
              <Layers className="w-8 h-8 text-slate-700" />
            </div>
            <div className="text-center space-y-2">
              <h3 className={`text-2xl font-black tracking-tight uppercase italic ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>No Circles Yet</h3>
              <p className="text-slate-500 max-sm px-6 font-medium">Be the architect of your campus vibe. Create the first circle for your major, hobby, or crew.</p>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-10 py-5 bg-indigo-600 text-white font-black rounded-2xl hover:scale-105 transition-all shadow-xl shadow-indigo-600/20 uppercase text-xs tracking-widest"
            >
              Start A Circle
            </button>
          </div>
        ) : (
          circles.map(c => (
            <div key={c.id} className={`border rounded-[40px] p-8 space-y-6 hover:border-indigo-500/30 transition-all group cursor-pointer relative overflow-hidden shadow-2xl ${theme === 'dark' ? 'bg-[#111] border-white/5' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <div className={`p-4 rounded-2xl ${c.type === 'Public' ? 'bg-indigo-600/10 text-indigo-400' : 'bg-amber-600/10 text-amber-400'}`}>
                  {c.type === 'Public' ? <Globe2 className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-500" />
                  <span className="text-sm font-black text-slate-400">{c.members}</span>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className={`text-2xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{c.name}</h3>
                <p className="text-sm text-slate-500 font-medium line-clamp-2">{c.description || 'Connecting minds across campus...'}</p>
              </div>
              <div className={`pt-4 flex items-center justify-between border-t ${theme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-600">{c.type} CIRCLE</span>
                <button className={`transition-colors ${theme === 'dark' ? 'text-white hover:text-indigo-400' : 'text-indigo-600 hover:text-indigo-800'}`}>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-600/5 rounded-full blur-3xl -mr-12 -mt-12"></div>
            </div>
          ))
        )}
      </div>

      {/* Create Circle Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => setIsModalOpen(false)}></div>
          <div className={`border rounded-[48px] w-full max-w-xl p-8 shadow-2xl relative z-10 animate-in zoom-in-95 ${theme === 'dark' ? 'bg-[#111] border-white/10' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between mb-8">
              <h2 className={`text-2xl font-black tracking-tighter uppercase italic ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>NEW CIRCLE</h2>
              <button onClick={() => setIsModalOpen(false)} className={`p-2 rounded-full ${theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-slate-100'}`}><X /></button>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-2">Circle Name</label>
                <input 
                  type="text" 
                  value={newCircle.name}
                  onChange={(e) => setNewCircle(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. UX Architects"
                  className={`w-full border rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all font-bold ${theme === 'dark' ? 'bg-white/5 border-white/5 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-2">Circle Type</label>
                <div className="grid grid-cols-2 gap-4">
                   <button 
                     onClick={() => setNewCircle(prev => ({ ...prev, type: 'Public' }))}
                     className={`p-4 rounded-2xl border transition-all flex items-center gap-3 ${newCircle.type === 'Public' ? 'bg-indigo-600 border-indigo-500 text-white' : (theme === 'dark' ? 'bg-white/5 border-white/5 text-slate-400 hover:text-white' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-700')}`}
                   >
                     <Globe2 className="w-5 h-5" />
                     <span className="text-xs font-black uppercase tracking-widest">Public</span>
                   </button>
                   <button 
                     onClick={() => setNewCircle(prev => ({ ...prev, type: 'Private' }))}
                     className={`p-4 rounded-2xl border transition-all flex items-center gap-3 ${newCircle.type === 'Private' ? 'bg-amber-600 border-amber-500 text-white' : (theme === 'dark' ? 'bg-white/5 border-white/5 text-slate-400 hover:text-white' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-700')}`}
                   >
                     <Lock className="w-5 h-5" />
                     <span className="text-xs font-black uppercase tracking-widest">Private</span>
                   </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-2">Mission / Description</label>
                <textarea 
                  value={newCircle.description}
                  onChange={(e) => setNewCircle(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="What's this community about?"
                  className={`w-full border rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all font-medium h-32 resize-none ${theme === 'dark' ? 'bg-white/5 border-white/5 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                />
              </div>

              <button 
                onClick={handleCreate}
                disabled={!newCircle.name.trim()}
                className={`w-full font-black py-5 rounded-2xl hover:scale-105 transition-all shadow-xl uppercase text-xs tracking-widest disabled:opacity-50 ${theme === 'dark' ? 'bg-white text-black' : 'bg-indigo-600 text-white'}`}
              >
                Manifest Circle
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
