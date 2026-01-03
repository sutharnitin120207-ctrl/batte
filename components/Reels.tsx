
import React, { useRef, useState, useEffect } from 'react';
import { MessageSquare, Share2, Music, Zap, Sparkles, Film, X, Send, Eye, Heart } from 'lucide-react';
import { Pulse, User } from '../types';

interface ReelsProps {
  pulses: Pulse[];
  setPulses: React.Dispatch<React.SetStateAction<Pulse[]>>;
  user: User;
  theme: 'dark' | 'light';
}

const ReelItem = ({ pulse, user, onLike, onComment, onPlay, theme }: { pulse: Pulse; user: User; onLike: (id: string) => void; onComment: (id: string, text: string) => void; onPlay: (id: string) => void; theme: 'dark' | 'light' }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { 
          videoRef.current?.play().catch(() => {}); 
          setIsPlaying(true); 
          onPlay(pulse.id); // Trigger view counting
        }
        else { videoRef.current?.pause(); setIsPlaying(false); }
      });
    }, { threshold: 0.7 });
    if (videoRef.current) observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, [pulse.id, onPlay]);

  const handleSendComment = () => {
    onComment(pulse.id, commentText);
    setCommentText('');
  };

  return (
    <div className="relative w-full h-[80vh] bg-black rounded-[48px] overflow-hidden shadow-2xl flex flex-col snap-start mb-8 group border border-white/5">
      <video ref={videoRef} src={pulse.content!} className="absolute inset-0 w-full h-full object-cover opacity-90" loop playsInline onClick={() => isPlaying ? videoRef.current?.pause() : videoRef.current?.play()} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20 pointer-events-none"></div>

      {/* Action Buttons */}
      <div className="absolute bottom-24 right-6 flex flex-col items-center gap-8 z-10">
        <div className="flex flex-col items-center gap-1.5">
          <button onClick={() => onLike(pulse.id)} className={`p-5 rounded-[2rem] backdrop-blur-3xl transition-all shadow-2xl ${pulse.likes?.includes(user.id) ? 'bg-indigo-600 text-white shadow-indigo-600/40' : 'bg-white/10 text-white border border-white/10 hover:bg-white/20'}`}>
            <Heart className={`w-7 h-7 ${pulse.likes?.includes(user.id) ? 'fill-white' : ''}`} />
          </button>
          <span className="text-white text-[11px] font-black uppercase tracking-widest">{pulse.likes?.length || 0}</span>
        </div>
        
        <div className="flex flex-col items-center gap-1.5">
          <button onClick={() => setShowComments(true)} className="p-5 rounded-[2rem] bg-white/10 backdrop-blur-3xl border border-white/10 text-white hover:bg-white/20 transition-all shadow-2xl">
            <MessageSquare className="w-7 h-7" />
          </button>
          <span className="text-white text-[11px] font-black uppercase tracking-widest">{pulse.comments?.length || 0}</span>
        </div>

        <div className="flex flex-col items-center gap-1.5 opacity-60">
          <div className="p-5 rounded-[2rem] bg-black/40 backdrop-blur-3xl border border-white/5 text-white shadow-2xl">
            <Eye className="w-7 h-7" />
          </div>
          <span className="text-white text-[11px] font-black uppercase tracking-widest">{pulse.views?.length || 0}</span>
        </div>

        <button className="p-5 rounded-[2rem] bg-white/10 backdrop-blur-3xl border border-white/10 text-white hover:bg-white/20 shadow-2xl transition-all"><Share2 className="w-7 h-7" /></button>
      </div>

      {/* Metadata */}
      <div className="absolute bottom-10 left-10 right-24 z-10">
        <div className="flex items-center gap-4 mb-6">
          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${pulse.authorHandle}`} className="w-12 h-12 rounded-2xl border-2 border-white/10 shadow-2xl" alt="" />
          <div className="flex flex-col">
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-sm">@{pulse.authorHandle}</h4>
            <span className="text-indigo-400 text-[9px] font-black uppercase tracking-widest mt-1">Direct Neural Sync</span>
          </div>
        </div>
        <p className="text-white/90 text-sm font-medium leading-relaxed max-w-sm italic">{pulse.caption}</p>
        {pulse.music && (
          <div className="flex items-center gap-3 mt-6 p-2 px-4 rounded-full bg-indigo-600/20 border border-indigo-600/30 w-fit backdrop-blur-3xl">
            <Music className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-white text-[9px] font-black uppercase tracking-[0.3em]">{pulse.music}</span>
          </div>
        )}
      </div>

      {/* Overlay Comment Panel */}
      {showComments && (
        <div className="absolute inset-0 bg-black/95 z-[50] p-12 flex flex-col animate-in slide-in-from-bottom-full duration-500">
           <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-indigo-500" />
                <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">Neural Feedback</h3>
              </div>
              <button onClick={() => setShowComments(false)} className="p-3 bg-white/5 rounded-full text-white hover:bg-white/10 transition-all"><X /></button>
           </div>
           <div className="flex-1 overflow-y-auto space-y-6 no-scrollbar">
              {pulse.comments?.length > 0 ? pulse.comments.map(c => (
                <div key={c.id} className="flex gap-4 group">
                   <img src={c.authorAvatar} className="w-10 h-10 rounded-xl shadow-lg group-hover:scale-110 transition-transform" alt="" />
                   <div className="flex flex-col">
                     <p className="text-xs font-black text-indigo-400 uppercase tracking-widest">{c.authorName}</p>
                     <p className="text-sm text-white/80 font-medium leading-relaxed mt-1">{c.text}</p>
                   </div>
                </div>
              )) : (
                <div className="h-full flex flex-col items-center justify-center opacity-20 space-y-4">
                  <MessageSquare className="w-12 h-12 text-white" />
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white">No feedback in registry</p>
                </div>
              )}
           </div>
           <div className="mt-8 flex gap-4">
              <input value={commentText} onChange={e => setCommentText(e.target.value)} placeholder="Say something..." className="flex-1 bg-white/5 border border-white/5 rounded-2xl px-8 text-sm outline-none text-white focus:border-indigo-500 transition-all font-bold placeholder:text-slate-700" />
              <button onClick={handleSendComment} className="p-5 bg-indigo-600 text-white rounded-2xl shadow-2xl shadow-indigo-600/40 hover:scale-105 active:scale-95 transition-all"><Send className="w-6 h-6" /></button>
           </div>
        </div>
      )}
    </div>
  );
};

export default function Reels({ pulses, setPulses, user, theme }: ReelsProps) {
  const videoPulses = pulses.filter(p => p.contentType === 'video');

  const handleLike = (id: string) => {
    setPulses(prev => prev.map(p => p.id === id ? { ...p, likes: (p.likes || []).includes(user.id) ? p.likes.filter(uid => uid !== user.id) : [...(p.likes || []), user.id] } : p));
  };

  const handleComment = (pulseId: string, text: string) => {
    if (!text.trim()) return;
    setPulses(prev => prev.map(p => {
      if (p.id === pulseId) {
        const comment = { id: Date.now().toString(), authorId: user.id, authorName: user.name, authorAvatar: user.avatar, text, timestamp: Date.now() };
        return { ...p, comments: [...(p.comments || []), comment] };
      }
      return p;
    }));
  };

  const handlePlay = (id: string) => {
    setPulses(prev => prev.map(p => {
      if (p.id === id && !(p.views || []).includes(user.id)) {
        return { ...p, views: [...(p.views || []), user.id] };
      }
      return p;
    }));
  };

  return (
    <div className="max-w-md mx-auto h-full animate-in fade-in duration-700">
      <div className="flex items-center justify-between mb-10 px-4">
        <div>
          <h1 className={`text-5xl font-black tracking-tighter italic uppercase leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Reels</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px] mt-2">Global Campus Feed</p>
        </div>
        <div className="p-4 bg-indigo-600/10 rounded-3xl">
          <Sparkles className="text-indigo-500 w-8 h-8" />
        </div>
      </div>
      <div className="h-full overflow-y-auto no-scrollbar snap-y snap-mandatory pb-40 px-2">
        {videoPulses.length > 0 ? videoPulses.map(p => (
          <ReelItem key={p.id} pulse={p} user={user} onLike={handleLike} onComment={handleComment} onPlay={handlePlay} theme={theme} />
        )) : (
          <div className="text-center py-40 opacity-20 flex flex-col items-center">
            <Film className="w-16 h-16 mb-6" />
            <h3 className="font-black uppercase tracking-widest text-xs">No vlogs found in archives.</h3>
            <p className="text-[10px] mt-2 max-w-[200px] leading-relaxed">Be the first to publish a neural sync to the reels feed.</p>
          </div>
        )}
      </div>
    </div>
  );
}
