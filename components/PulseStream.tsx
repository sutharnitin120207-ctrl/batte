
import React, { useState, useRef, useMemo } from 'react';
import { Plus, X, Image as ImageIcon, Film, Music, Send, Zap, MessageSquare, Share2, Sparkles, Ghost, TrendingUp, Heart, Eye } from 'lucide-react';
import { User, Pulse, Story } from '../types';

interface PulseStreamProps {
  user: User;
  pulses: Pulse[];
  setPulses: React.Dispatch<React.SetStateAction<Pulse[]>>;
  stories: Story[];
  setStories: React.Dispatch<React.SetStateAction<Story[]>>;
  onProfileClick: (id: string) => void;
  theme: 'dark' | 'light';
}

const MUSIC_TRACKS = ['Campus Lofi', 'Deep Focus', 'Study Beats', 'Midnight Drive', 'Exam Grind'];

export default function PulseStream({ user, pulses, setPulses, stories, setStories, onProfileClick, theme }: PulseStreamProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [postType, setPostType] = useState<'pulse' | 'story'>('pulse');
  const [newCaption, setNewCaption] = useState('');
  const [selectedMusic, setSelectedMusic] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<{ data: string; type: 'image' | 'video' } | null>(null);
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [commentingOn, setCommentingOn] = useState<string | null>(null);
  const [newComment, setNewComment] = useState('');
  
  // Story Interaction States
  const [storyReply, setStoryReply] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePost = () => {
    if (!selectedMedia) return;
    if (postType === 'pulse') {
      const newPulse: Pulse = {
        id: Math.random().toString(36).substr(2, 9),
        authorId: user.id, authorName: user.name, authorHandle: user.handle,
        content: selectedMedia.data, contentType: selectedMedia.type,
        caption: newCaption, timestamp: Date.now(),
        likes: [], comments: [], music: selectedMusic, views: []
      };
      setPulses(prev => [newPulse, ...prev]);
    } else {
      const newStory: Story = {
        id: Math.random().toString(36).substr(2, 9),
        authorId: user.id, authorName: user.name, authorAvatar: user.avatar,
        content: selectedMedia.data, type: selectedMedia.type, timestamp: Date.now(),
        likes: [], replies: [], views: []
      };
      setStories(prev => [newStory, ...prev]);
    }
    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setNewCaption(''); setSelectedMedia(null); setSelectedMusic('');
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const data = ev.target?.result as string;
      setSelectedMedia({ data, type: file.type.startsWith('video/') ? 'video' : 'image' });
    };
    reader.readAsDataURL(file);
  };

  const handleLike = (id: string) => {
    setPulses(prev => prev.map(p => {
      if (p.id === id) {
        const liked = p.likes?.includes(user.id);
        return { ...p, likes: liked ? p.likes.filter(uid => uid !== user.id) : [...(p.likes || []), user.id] };
      }
      return p;
    }));
  };

  const openStory = (story: Story) => {
    setActiveStory(story);
    // Track unique view
    setStories(prev => prev.map(s => {
      if (s.id === story.id && !s.views?.includes(user.id)) {
        return { ...s, views: [...(s.views || []), user.id] };
      }
      return s;
    }));
  };

  const handleStoryLike = (storyId: string) => {
    setStories(prev => prev.map(s => {
      if (s.id === storyId) {
        const currentLikes = s.likes || [];
        const isLiked = currentLikes.includes(user.id);
        const updated = { ...s, likes: isLiked ? currentLikes.filter(id => id !== user.id) : [...currentLikes, user.id] };
        if (activeStory?.id === storyId) setActiveStory(updated);
        return updated;
      }
      return s;
    }));
  };

  const addComment = (pulseId: string) => {
    if (!newComment.trim()) return;
    setPulses(prev => prev.map(p => {
      if (p.id === pulseId) {
        const comment = {
          id: Date.now().toString(), authorId: user.id, authorName: user.name,
          authorAvatar: user.avatar, text: newComment, timestamp: Date.now()
        };
        return { ...p, comments: [...(p.comments || []), comment] };
      }
      return p;
    }));
    setNewComment('');
    setCommentingOn(null);
  };

  const groupedStories = useMemo(() => {
    const map = new Map();
    // Sort to show latest first
    const sorted = [...stories].sort((a, b) => b.timestamp - a.timestamp);
    sorted.forEach(s => {
      if (!map.has(s.authorId)) map.set(s.authorId, s);
    });
    return Array.from(map.values());
  }, [stories]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
      {/* Stories Row */}
      <div className="lg:col-span-12 flex items-center gap-6 overflow-x-auto no-scrollbar pb-6 px-2">
        <div onClick={() => { setIsModalOpen(true); setPostType('story'); }} className="flex flex-col items-center gap-2 cursor-pointer shrink-0 group">
          <div className="w-20 h-20 rounded-[28px] border-2 border-dashed border-indigo-500 flex items-center justify-center bg-indigo-500/5 group-hover:bg-indigo-500/10 transition-all">
            <Plus className="text-indigo-500" />
          </div>
          <span className="text-[10px] font-black uppercase text-indigo-500 tracking-widest">Post Story</span>
        </div>
        {groupedStories.map(s => (
          <div key={s.id} onClick={() => openStory(s)} className="flex flex-col items-center gap-2 cursor-pointer shrink-0 animate-in fade-in zoom-in group">
             <div className="w-20 h-20 rounded-[28px] p-1 bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-rose-500 shadow-xl group-hover:scale-110 transition-transform">
                <img src={s.authorAvatar} className="w-full h-full rounded-[24px] bg-black object-cover border-4 border-black" alt="" />
             </div>
             <span className="text-[10px] font-black uppercase opacity-60 tracking-widest">{s.authorName.split(' ')[0]}</span>
          </div>
        ))}
      </div>

      <div className="lg:col-span-8 space-y-8">
        <div className={`p-8 rounded-[40px] border flex items-center gap-6 cursor-pointer hover:border-indigo-500/30 transition-all ${theme === 'dark' ? 'bg-[#111] border-white/5' : 'bg-white border-slate-200 shadow-md'}`} onClick={() => { setIsModalOpen(true); setPostType('pulse'); }}>
          <img src={user.avatar} className="w-12 h-12 rounded-2xl shadow-lg" alt="" />
          <span className="text-slate-500 font-black uppercase tracking-widest text-xs">Broadcast a campus moment...</span>
          <ImageIcon className="ml-auto text-indigo-500" />
        </div>

        {pulses.length === 0 ? (
          <div className="text-center py-20 opacity-30"><Ghost className="mx-auto mb-4" /><h3>No pulses found in registry.</h3></div>
        ) : (
          pulses.map(p => (
            <article key={p.id} className={`rounded-[40px] border overflow-hidden shadow-2xl transition-all ${theme === 'dark' ? 'bg-[#111] border-white/5' : 'bg-white border-slate-200'}`}>
              <div className="p-6 flex items-center gap-4">
                <img onClick={() => onProfileClick(p.authorId)} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${p.authorHandle}`} className="w-10 h-10 rounded-xl cursor-pointer border-2 border-white/5" alt="" />
                <div>
                  <h4 onClick={() => onProfileClick(p.authorId)} className="text-sm font-black cursor-pointer leading-none">{p.authorName}</h4>
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">@{p.authorHandle}</p>
                </div>
              </div>
              {p.content && (
                <div className="px-6 pb-4">
                  <div className="aspect-video rounded-[32px] overflow-hidden bg-black shadow-inner">
                    {p.contentType === 'video' ? <video src={p.content} controls className="w-full h-full object-cover" /> : <img src={p.content} className="w-full h-full object-cover" />}
                  </div>
                </div>
              )}
              <div className="px-8 py-4 space-y-2">
                {p.music && <div className="flex items-center gap-2 text-indigo-500 text-[10px] font-black uppercase tracking-widest"><Music className="w-3 h-3" /> {p.music}</div>}
                <p className={`text-sm font-medium leading-relaxed ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'}`}>{p.caption}</p>
              </div>
              <div className="px-8 pb-8 flex items-center gap-6">
                <button onClick={() => handleLike(p.id)} className="flex items-center gap-2 group">
                  <Zap className={`w-6 h-6 ${p.likes?.includes(user.id) ? 'fill-indigo-500 text-indigo-500' : 'text-slate-500'}`} />
                  <span className="text-sm font-black">{p.likes?.length || 0}</span>
                </button>
                <button onClick={() => setCommentingOn(p.id)} className="flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-slate-500" />
                  <span className="text-sm font-black">{p.comments?.length || 0}</span>
                </button>
                <div className="flex items-center gap-2 text-slate-500">
                  <Eye className="w-5 h-5" />
                  <span className="text-sm font-black">{p.views?.length || 0}</span>
                </div>
                <button onClick={() => {
                  navigator.clipboard.writeText(`${window.location.origin}/pulse/${p.id}`);
                  alert('Beam link copied!');
                }} className="ml-auto"><Share2 className="w-6 h-6 text-slate-500 hover:text-indigo-500 transition-colors" /></button>
              </div>

              {commentingOn === p.id && (
                <div className="px-8 pb-8 animate-in slide-in-from-top-4">
                   <div className="space-y-4 mb-4 max-h-40 overflow-y-auto no-scrollbar border-t border-white/5 pt-4">
                      {p.comments?.map(c => (
                        <div key={c.id} className="flex gap-3">
                          <img src={c.authorAvatar} className="w-6 h-6 rounded-lg" alt="" />
                          <div><span className="text-xs font-black mr-2">{c.authorName}</span><span className="text-xs opacity-70">{c.text}</span></div>
                        </div>
                      ))}
                   </div>
                   <div className="flex gap-4">
                      <input value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="Add a neural comment..." className={`flex-1 rounded-xl px-4 text-xs outline-none border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/5 focus:border-indigo-500 text-white' : 'bg-slate-50 border-slate-200 focus:border-indigo-500 text-black'}`} />
                      <button onClick={() => addComment(p.id)} className="p-3 bg-indigo-600 rounded-xl shadow-xl shadow-indigo-600/20"><Send className="w-4 h-4 text-white" /></button>
                   </div>
                </div>
              )}
            </article>
          ))
        )}
      </div>

      <div className="hidden lg:block lg:col-span-4 space-y-8 sticky top-24 h-fit">
        <div className={`rounded-[40px] p-8 border ${theme === 'dark' ? 'bg-[#111] border-white/5' : 'bg-white border-slate-200 shadow-xl'}`}>
          <h3 className={`font-black flex items-center gap-3 mb-6 uppercase tracking-widest ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}><TrendingUp className="text-indigo-500" /> Campus Hot</h3>
          <div className="space-y-4 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
            <p className="hover:text-indigo-500 cursor-pointer transition-colors">#BaateLive</p>
            <p className="hover:text-indigo-500 cursor-pointer transition-colors">#LibraryRush</p>
            <p className="hover:text-indigo-500 cursor-pointer transition-colors">#ExamVibes</p>
            <p className="hover:text-indigo-500 cursor-pointer transition-colors">#EngineeringWeek</p>
          </div>
        </div>
      </div>

      {/* Story Viewer Enhanced */}
      {activeStory && (
        <div className="fixed inset-0 z-[250] bg-black flex items-center justify-center animate-in fade-in">
           <div className="absolute top-10 left-10 flex items-center gap-4 text-white z-[60]">
              <img src={activeStory.authorAvatar} className="w-10 h-10 rounded-xl cursor-pointer border-2 border-white/10" onClick={() => { onProfileClick(activeStory.authorId); setActiveStory(null); }} alt="" />
              <div className="flex flex-col">
                <span className="font-black uppercase tracking-widest text-sm">{activeStory.authorName}</span>
                <span className="text-[10px] opacity-60 font-bold">Campus Story</span>
              </div>
           </div>
           
           <div className="absolute top-10 right-10 flex items-center gap-4 z-[60]">
             <div className="bg-white/10 backdrop-blur-3xl px-4 py-2 rounded-full border border-white/10 flex items-center gap-2 text-white">
                <Eye className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase">{activeStory.views?.length || 0}</span>
             </div>
             <button onClick={() => setActiveStory(null)} className="text-white p-3 hover:bg-white/10 rounded-full transition-all"><X /></button>
           </div>
           
           <div className="w-full max-w-lg aspect-[9/16] bg-[#050505] overflow-hidden shadow-4xl relative">
              {activeStory.type === 'video' ? (
                <video src={activeStory.content} autoPlay loop className="w-full h-full object-cover" />
              ) : (
                <img src={activeStory.content} className="w-full h-full object-cover" alt="" />
              )}
              
              {/* Interaction Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-black via-black/40 to-transparent">
                 <div className="flex items-center gap-4">
                    <div className="flex-1 relative">
                       <input 
                         type="text" 
                         value={storyReply}
                         onChange={(e) => setStoryReply(e.target.value)}
                         placeholder="Send message..." 
                         className="w-full bg-white/10 backdrop-blur-3xl border border-white/10 rounded-full px-6 py-4 text-white text-xs font-bold outline-none focus:bg-white/20 transition-all placeholder:text-white/40" 
                       />
                       <button 
                         onClick={() => {
                           if (!storyReply.trim()) return;
                           alert('Neural reply sent!');
                           setStoryReply('');
                         }}
                         className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-400 hover:text-indigo-300 transition-all"
                       >
                         <Send className="w-4 h-4" />
                       </button>
                    </div>
                    <button 
                      onClick={() => handleStoryLike(activeStory.id)}
                      className={`p-4 rounded-full backdrop-blur-3xl border transition-all ${activeStory.likes?.includes(user.id) ? 'bg-rose-600 border-rose-600 text-white scale-110 shadow-xl shadow-rose-600/40' : 'bg-white/10 border-white/10 text-white hover:bg-white/20'}`}
                    >
                       <Heart className={`w-5 h-5 ${activeStory.likes?.includes(user.id) ? 'fill-white' : ''}`} />
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* New Post Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setIsModalOpen(false)}></div>
          <div className={`rounded-[48px] border w-full max-w-xl p-10 shadow-2xl relative z-10 animate-in zoom-in-95 ${theme === 'dark' ? 'bg-[#0A0A0A] border-white/10' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between mb-8">
              <h2 className={`text-2xl font-black italic uppercase tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>New {postType}</h2>
              <button onClick={() => setIsModalOpen(false)} className={`p-2 rounded-full ${theme === 'dark' ? 'hover:bg-white/5 text-white' : 'hover:bg-slate-100 text-black'}`}><X /></button>
            </div>
            {selectedMedia && (
              <div className="relative mb-6 rounded-3xl overflow-hidden aspect-video bg-black shadow-2xl">
                {selectedMedia.type === 'video' ? <video src={selectedMedia.data} className="w-full h-full object-cover" /> : <img src={selectedMedia.data} className="w-full h-full object-cover" />}
                <button onClick={() => setSelectedMedia(null)} className="absolute top-4 right-4 p-2 bg-black/60 backdrop-blur-xl rounded-full text-white"><X className="w-4 h-4" /></button>
              </div>
            )}
            <textarea value={newCaption} onChange={e => setNewCaption(e.target.value)} placeholder="What's the synthesis today?..." className={`w-full bg-transparent text-lg font-bold min-h-[120px] outline-none resize-none mb-6 no-scrollbar ${theme === 'dark' ? 'text-white placeholder:text-slate-700' : 'text-slate-900 placeholder:text-slate-300'}`} />
            
            <div className="flex flex-wrap gap-2 mb-8">
              {MUSIC_TRACKS.map(m => (
                <button key={m} onClick={() => setSelectedMusic(m)} className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${selectedMusic === m ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl' : (theme === 'dark' ? 'border-white/10 text-slate-500' : 'border-slate-200 text-slate-400 hover:border-indigo-300')}`}>{m}</button>
              ))}
            </div>

            <div className={`flex items-center justify-between border-t pt-8 ${theme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
              <div className="flex gap-4">
                 <input type="file" ref={fileInputRef} onChange={handleFile} accept="image/*,video/*" className="hidden" />
                 <button onClick={() => fileInputRef.current?.click()} className={`p-4 rounded-2xl transition-all ${theme === 'dark' ? 'bg-white/5 text-indigo-500 hover:bg-white/10' : 'bg-slate-50 text-indigo-600 hover:bg-indigo-50'}`}><ImageIcon /></button>
                 <button onClick={() => fileInputRef.current?.click()} className={`p-4 rounded-2xl transition-all ${theme === 'dark' ? 'bg-white/5 text-rose-500 hover:bg-white/10' : 'bg-slate-50 text-rose-600 hover:bg-rose-50'}`}><Film /></button>
              </div>
              <button onClick={handlePost} disabled={!selectedMedia} className="px-12 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase text-xs tracking-[0.3em] shadow-2xl shadow-indigo-600/30 disabled:opacity-50 hover:scale-105 active:scale-95 transition-all">Manifest</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
