
import React, { useState, useMemo } from 'react';
import { Settings, Zap, Users, Sparkles, AtSign, BookOpen, LogOut, UserPlus, UserCheck, X, Grid, Play, Camera, Eye } from 'lucide-react';
import { User, Pulse } from '../types';

interface ProfileCardProps {
  user: User;
  currentUser: User;
  onFollow: (id: string) => void;
  onLogout: () => void;
  pulses: Pulse[];
  theme: 'dark' | 'light';
  onProfileClick: (id: string) => void;
  allUsers: User[];
}

export default function ProfileCard({ user, currentUser, onFollow, onLogout, pulses, theme, onProfileClick, allUsers }: ProfileCardProps) {
  const [activeTab, setActiveTab] = useState<'posts' | 'reels'>('posts');
  const [listModal, setListModal] = useState<'followers' | 'following' | null>(null);

  const isMe = user.id === currentUser.id;
  const isFollowing = currentUser.following.includes(user.id);
  
  const userPulses = useMemo(() => pulses.filter(p => p.authorId === user.id), [pulses, user.id]);
  const postGrid = useMemo(() => userPulses.filter(p => p.contentType !== 'video'), [userPulses]);
  const reelGrid = useMemo(() => userPulses.filter(p => p.contentType === 'video'), [userPulses]);

  const displayList = useMemo(() => {
    if (!listModal) return [];
    const ids = listModal === 'followers' ? user.followers : user.following;
    return allUsers.filter(u => ids.includes(u.id));
  }, [listModal, user, allUsers]);

  return (
    <div className="max-w-5xl mx-auto space-y-16 animate-in fade-in duration-700 pb-24">
      {/* Header Profile Section */}
      <div className={`relative rounded-[4rem] border overflow-hidden shadow-4xl ${theme === 'dark' ? 'bg-[#0A0A0A] border-white/5' : 'bg-white border-slate-200'}`}>
        <div className={`h-64 relative ${theme === 'dark' ? 'bg-gradient-to-br from-indigo-950 via-black to-black' : 'bg-gradient-to-br from-indigo-100 via-white to-white'}`}>
           <div className="absolute top-10 right-10 flex gap-4">
              {isMe ? (
                <>
                  <button className="p-5 rounded-3xl backdrop-blur-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"><Settings className="w-7 h-7" /></button>
                  <button onClick={onLogout} className="p-5 rounded-3xl backdrop-blur-3xl bg-rose-500/10 border border-rose-500/20 text-rose-500 hover:bg-rose-500 hover:text-white transition-all"><LogOut className="w-7 h-7" /></button>
                </>
              ) : (
                <button onClick={() => onFollow(user.id)} className={`flex items-center gap-3 px-8 py-4 rounded-[2rem] font-black uppercase text-xs tracking-widest transition-all ${isFollowing ? 'bg-white/10 text-white border border-white/10' : 'bg-indigo-600 text-white shadow-2xl shadow-indigo-600/30'}`}>
                  {isFollowing ? <><UserCheck className="w-5 h-5" /> Following</> : <><UserPlus className="w-5 h-5" /> Follow</>}
                </button>
              )}
           </div>
        </div>

        <div className="px-10 md:px-16 pb-16">
          <div className="relative flex flex-col md:flex-row items-center md:items-end gap-12 -mt-24">
            <div className="w-56 h-56 rounded-[3.5rem] p-1.5 bg-gradient-to-tr from-indigo-500 to-violet-600 shadow-4xl">
              <img src={user.avatar} className={`w-full h-full rounded-[3.2rem] object-cover border-8 ${theme === 'dark' ? 'border-[#0A0A0A]' : 'border-white'}`} alt="" />
            </div>
            <div className="flex-1 text-center md:text-left space-y-4">
               <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">{user.name}</h1>
               <div className="flex flex-wrap items-center justify-center md:justify-start gap-5">
                  <div className="flex items-center gap-2 text-indigo-500 bg-indigo-500/10 px-5 py-2.5 rounded-full border border-indigo-500/20">
                    <AtSign className="w-4 h-4" />
                    <span className="text-xs font-black uppercase tracking-widest">{user.handle}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 font-black uppercase text-[10px] tracking-widest">
                    <BookOpen className="w-4 h-4" />
                    <span>{user.major} • Year {user.year}</span>
                  </div>
               </div>
               {user.bio && <p className="text-slate-400 font-medium max-w-lg italic">{user.bio}</p>}
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-white/5">
            <div className="text-center md:text-left cursor-default">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center justify-center md:justify-start gap-2 mb-2">
                <Zap className="w-4 h-4 text-indigo-500" /> Pulses
              </p>
              <p className={`text-4xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{userPulses.length}</p>
            </div>
            <div className="text-center md:text-left cursor-pointer group" onClick={() => setListModal('followers')}>
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center justify-center md:justify-start gap-2 mb-2 group-hover:text-indigo-500 transition-colors">
                <Users className="w-4 h-4 text-indigo-500" /> Followers
              </p>
              <p className={`text-4xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{user.followers.length}</p>
            </div>
            <div className="text-center md:text-left cursor-pointer group" onClick={() => setListModal('following')}>
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center justify-center md:justify-start gap-2 mb-2 group-hover:text-indigo-500 transition-colors">
                <Users className="w-4 h-4 text-indigo-500" /> Following
              </p>
              <p className={`text-4xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{user.following.length}</p>
            </div>
            <div className="text-center md:text-left cursor-default">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center justify-center md:justify-start gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-indigo-500" /> Hype
              </p>
              <p className={`text-4xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{userPulses.reduce((acc, p) => acc + (p.likes?.length || 0), 0)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="space-y-12">
        <div className={`flex justify-center gap-16 border-b ${theme === 'dark' ? 'border-white/5' : 'border-slate-200'}`}>
          <button 
            onClick={() => setActiveTab('posts')}
            className={`flex items-center gap-3 py-6 text-xs font-black uppercase tracking-[0.3em] transition-all border-b-2 ${activeTab === 'posts' ? 'border-indigo-500 text-indigo-500' : 'border-transparent text-slate-500'}`}
          >
            <Grid className="w-5 h-5" /> Posts
          </button>
          <button 
            onClick={() => setActiveTab('reels')}
            className={`flex items-center gap-3 py-6 text-xs font-black uppercase tracking-[0.3em] transition-all border-b-2 ${activeTab === 'reels' ? 'border-indigo-500 text-indigo-500' : 'border-transparent text-slate-500'}`}
          >
            <Play className="w-5 h-5" /> Reels
          </button>
        </div>

        {activeTab === 'posts' ? (
          postGrid.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4 duration-500">
              {postGrid.map(p => (
                <div key={p.id} className="aspect-square rounded-[3rem] overflow-hidden border border-white/5 relative group cursor-pointer bg-[#111]">
                   {p.content && <img src={p.content} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />}
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-black">
                      <Zap className="fill-white w-5 h-5" /> {p.likes?.length || 0}
                   </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 opacity-20"><Camera className="mx-auto mb-6 w-12 h-12" /><h3>No pulses captured.</h3></div>
          )
        ) : (
          reelGrid.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4 duration-500">
              {reelGrid.map(p => (
                <div key={p.id} className="aspect-[9/16] rounded-[3rem] overflow-hidden border border-white/5 relative group cursor-pointer bg-black">
                   {p.content && <video src={p.content} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" />}
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4 text-white font-black">
                      <div className="flex items-center gap-2">
                        <Play className="fill-white w-5 h-5" /> {p.likes?.length || 0}
                      </div>
                      <div className="flex items-center gap-2 text-xs opacity-80">
                        <Eye className="w-4 h-4" /> {p.views?.length || 0} views
                      </div>
                   </div>
                   <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-[10px] truncate opacity-80 font-black uppercase text-white tracking-widest">{p.caption}</p>
                   </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 opacity-20"><Play className="mx-auto mb-6 w-12 h-12" /><h3>No reels published.</h3></div>
          )
        )}
      </div>

      {/* List Modal (Followers/Following) */}
      {listModal && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" onClick={() => setListModal(null)}></div>
          <div className={`rounded-[4rem] border w-full max-w-md p-10 shadow-4xl relative z-10 animate-in zoom-in-95 ${theme === 'dark' ? 'bg-[#0A0A0A] border-white/10' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between mb-8">
              <h2 className={`text-2xl font-black italic uppercase ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{listModal}</h2>
              <button onClick={() => setListModal(null)} className={`p-2 rounded-full ${theme === 'dark' ? 'hover:bg-white/10 text-white' : 'hover:bg-slate-100 text-black'}`}><X /></button>
            </div>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto no-scrollbar">
              {displayList.length > 0 ? displayList.map(u => (
                <div key={u.id} className={`flex items-center justify-between p-4 rounded-3xl transition-all cursor-pointer ${theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-slate-50'}`} onClick={() => { onProfileClick(u.id); setListModal(null); }}>
                  <div className="flex items-center gap-4">
                    <img src={u.avatar} className="w-12 h-12 rounded-2xl object-cover shadow-lg" alt="" />
                    <div>
                      <p className={`text-sm font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{u.name}</p>
                      <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-widest">@{u.handle}</p>
                    </div>
                  </div>
                  <button className={`p-3 rounded-2xl ${theme === 'dark' ? 'bg-white/5 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
                    <Users className="w-4 h-4" />
                  </button>
                </div>
              )) : (
                <div className="text-center py-10 opacity-30 text-xs font-black uppercase tracking-widest">No entries found in registry</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
