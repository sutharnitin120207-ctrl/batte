
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Phone, 
  Video, 
  X, 
  Paperclip, 
  Send, 
  ChevronRight, 
  MessageSquare, 
  Ghost, 
  Plus, 
  Sparkles, 
  FileText, 
  Download,
  Image as ImageIcon,
  CheckCheck,
  // Added missing Zap icon
  Zap
} from 'lucide-react';
import { User, Message } from '../types';
import { getAcademicAssistance } from '../services/gemini';

interface DirectMessagesProps {
  user: User;
  conversations: Record<string, Message[]>;
  setConversations: React.Dispatch<React.SetStateAction<Record<string, Message[]>>>;
  allUsers: User[];
  onInitiateCall: (peer: User, type: 'audio' | 'video') => void;
  theme: 'dark' | 'light';
}

export default function DirectMessages({ user, conversations, setConversations, allUsers, onInitiateCall, theme }: DirectMessagesProps) {
  const [activeTalkId, setActiveTalkId] = useState<string | null>(null);
  const [msgInput, setMsgInput] = useState('');
  const [isNewTalkModalOpen, setIsNewTalkModalOpen] = useState(false);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [conversations, activeTalkId]);

  const activeTalkUser = useMemo(() => {
    return allUsers.find(u => u.id === activeTalkId);
  }, [activeTalkId, allUsers]);

  const activeMessages = useMemo(() => {
    return activeTalkId ? (conversations[activeTalkId] || []) : [];
  }, [activeTalkId, conversations]);

  const handleSendMessage = async (text: string, attachment?: { type: 'image' | 'file', data: string, name?: string }) => {
    if ((!text.trim() && !attachment) || !activeTalkId) return;
    
    const userMsgId = Math.random().toString(36).substr(2, 9);
    const newMessage: Message = {
      id: userMsgId,
      senderId: user.id,
      senderName: user.name,
      text: text,
      timestamp: Date.now(),
      isMe: true,
      attachment: attachment
    };

    setConversations(prev => ({
      ...prev,
      [activeTalkId]: [...(prev[activeTalkId] || []), newMessage]
    }));
    setMsgInput('');

    if (activeTalkId === 'ai-tutor') {
      setIsAiTyping(true);
      try {
        const aiResponse = await getAcademicAssistance(text || "Help me with this data.", `Student: ${user.name}, Major: ${user.major}. Context: Messaging AI Tutor.`);
        const aiMessage: Message = {
          id: Math.random().toString(36).substr(2, 9),
          senderId: 'ai-tutor',
          senderName: 'BAATE AI PRO',
          text: aiResponse,
          timestamp: Date.now(),
          isMe: false
        };
        setConversations(prev => ({ ...prev, 'ai-tutor': [...(prev['ai-tutor'] || []), aiMessage] }));
      } finally {
        setIsAiTyping(false);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const data = event.target?.result as string;
      const isImage = file.type.startsWith('image/');
      handleSendMessage('', {
        type: isImage ? 'image' : 'file',
        data: data,
        name: file.name
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={`h-[78vh] flex gap-10 overflow-hidden rounded-[3.5rem] border shadow-4xl transition-all duration-500 animate-in zoom-in-95 ${theme === 'dark' ? 'bg-[#0A0A0A] border-white/5 shadow-black' : 'bg-white border-slate-200 shadow-indigo-100'}`}>
      
      {/* Sidebar - Inbox */}
      <div className={`w-full md:w-80 lg:w-96 flex flex-col border-r transition-all ${activeTalkId ? 'hidden md:flex' : 'flex'} ${theme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
        <div className="p-10 flex items-center justify-between">
          <h2 className={`text-5xl font-black tracking-tighter italic uppercase ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Talk</h2>
          <button onClick={() => setIsNewTalkModalOpen(true)} className="p-5 rounded-2xl bg-indigo-600 text-white shadow-2xl shadow-indigo-600/30 hover:scale-110 transition-transform">
            <Plus className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 no-scrollbar">
          {Object.keys(conversations).map(uid => {
            const u = allUsers.find(u => u.id === uid);
            if (!u) return null;
            const lastMsg = conversations[uid][conversations[uid].length - 1];
            return (
              <button key={uid} onClick={() => setActiveTalkId(uid)} className={`w-full flex items-center gap-5 p-6 rounded-[2.5rem] border transition-all ${activeTalkId === uid ? (theme === 'dark' ? 'bg-indigo-600/10 border-indigo-600/20 shadow-2xl' : 'bg-indigo-50 border-indigo-100 shadow-md') : (theme === 'dark' ? 'border-transparent hover:bg-white/5' : 'border-transparent hover:bg-slate-50')}`}>
                <div className="relative">
                  <img src={u.avatar} className="w-16 h-16 rounded-[1.5rem] object-cover shadow-xl" alt="" />
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-4 rounded-full border-black"></span>
                </div>
                <div className="flex-1 text-left overflow-hidden">
                  <h4 className={`font-black text-sm tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{u.name}</h4>
                  <p className="text-xs truncate font-bold text-slate-500 mt-1 opacity-60">
                    {lastMsg?.attachment ? `📎 Neural Beam` : lastMsg?.text || 'Ready for session'}
                  </p>
                </div>
                <ChevronRight className={`w-5 h-5 transition-transform ${activeTalkId === uid ? 'text-indigo-500 translate-x-2' : 'text-slate-800 opacity-20'}`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Channel Area */}
      {activeTalkId && activeTalkUser ? (
        <div className="flex-1 flex flex-col animate-in slide-in-from-right-12 duration-500">
          <div className={`p-10 flex items-center justify-between border-b ${theme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
            <div className="flex items-center gap-6">
              <button onClick={() => setActiveTalkId(null)} className="md:hidden p-3 text-slate-500 hover:text-white"><ChevronRight className="rotate-180" /></button>
              <img src={activeTalkUser.avatar} className="w-14 h-14 rounded-2xl object-cover shadow-2xl border border-white/10" alt="" />
              <div>
                <h3 className={`font-black text-xl tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{activeTalkUser.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                   <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500">Neural Link Active</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => onInitiateCall(activeTalkUser, 'audio')} className={`p-5 rounded-[1.5rem] transition-all ${theme === 'dark' ? 'bg-white/5 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}><Phone className="w-6 h-6" /></button>
              <button onClick={() => onInitiateCall(activeTalkUser, 'video')} className={`p-5 rounded-[1.5rem] transition-all ${theme === 'dark' ? 'bg-white/5 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}><Video className="w-7 h-7" /></button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-12 space-y-8 flex flex-col no-scrollbar">
            {activeMessages.map(m => (
              <div key={m.id} className={`self-${m.isMe ? 'end' : 'start'} max-w-[85%] sm:max-w-[70%]`}>
                <div className={`p-6 rounded-[2.5rem] text-sm font-medium leading-relaxed shadow-3xl ${m.isMe ? 'bg-indigo-600 text-white rounded-tr-none' : (theme === 'dark' ? 'bg-[#111] text-slate-100 border border-white/5 rounded-tl-none' : 'bg-slate-100 text-slate-900 rounded-tl-none')}`}>
                  {m.attachment?.type === 'image' && <img src={m.attachment.data} className="rounded-3xl mb-5 w-full object-cover max-h-96 shadow-2xl border border-white/10" alt="" />}
                  {m.attachment?.type === 'file' && (
                    <div className="flex items-center gap-5 bg-black/30 p-5 rounded-3xl mb-5 border border-white/10 group">
                      <FileText className="w-8 h-8 text-indigo-400" />
                      <div className="flex-1 overflow-hidden">
                        <p className="text-xs font-black truncate">{m.attachment.name}</p>
                        <p className="text-[9px] uppercase tracking-widest opacity-50">Payload Beam Ready</p>
                      </div>
                      <button className="p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"><Download className="w-5 h-5" /></button>
                    </div>
                  )}
                  <div className="prose prose-sm prose-invert max-w-none">
                     {m.text}
                  </div>
                  <div className="mt-3 flex items-center justify-end gap-1.5 opacity-40">
                     <span className="text-[9px] font-black uppercase">Synced</span>
                     <CheckCheck className="w-3 h-3" />
                  </div>
                </div>
              </div>
            ))}
            {isAiTyping && (
              <div className="self-start flex items-center gap-4 p-6 rounded-[2.5rem] bg-indigo-600/10 border border-indigo-600/20 text-indigo-400 animate-pulse">
                <Sparkles className="w-5 h-5" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">AI Synthesis in progress...</span>
              </div>
            )}
          </div>

          <div className="p-10">
            <div className={`flex items-center gap-5 p-4 rounded-[3rem] border focus-within:ring-4 ring-indigo-500/10 transition-all shadow-4xl ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200'}`}>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
              <button onClick={() => fileInputRef.current?.click()} className="p-5 rounded-[2rem] text-slate-500 hover:text-indigo-400 hover:bg-white/5 transition-all"><Paperclip className="w-6 h-6" /></button>
              <input 
                type="text" 
                value={msgInput} 
                onChange={(e) => setMsgInput(e.target.value)} 
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(msgInput)}
                placeholder="Secure transmission..." 
                className="flex-1 bg-transparent border-none outline-none text-sm font-medium placeholder:text-slate-700" 
              />
              <button onClick={() => handleSendMessage(msgInput)} className="p-5 rounded-[2rem] bg-indigo-600 text-white shadow-2xl shadow-indigo-600/40 hover:scale-105 active:scale-95 transition-all">
                <Send className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 flex-col items-center justify-center text-center p-20 space-y-8 animate-in fade-in duration-1000">
           <div className={`w-40 h-40 rounded-[3.5rem] flex items-center justify-center border shadow-4xl relative ${theme === 'dark' ? 'bg-[#111] border-white/10' : 'bg-white border-slate-200'}`}>
              <MessageSquare className="w-16 h-16 text-indigo-600" />
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center shadow-xl border-4 border-[#0a0a0a]">
                <Zap className="w-5 h-5 text-white" />
              </div>
           </div>
           <div className="space-y-4">
             <h3 className={`text-5xl font-black tracking-tighter italic uppercase ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Neural Talk</h3>
             <p className="text-slate-500 font-medium max-w-sm mx-auto leading-relaxed">Secure campus communications. Select an academic entity to open the neural channel.</p>
           </div>
           <button onClick={() => setIsNewTalkModalOpen(true)} className="px-16 py-6 bg-indigo-600 text-white font-black rounded-[2.2rem] shadow-4xl shadow-indigo-600/30 hover:scale-105 transition-all uppercase text-xs tracking-[0.3em]">Initialize session</button>
        </div>
      )}

      {isNewTalkModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-3xl" onClick={() => setIsNewTalkModalOpen(false)}></div>
          <div className={`rounded-[4rem] border w-full max-w-2xl p-12 shadow-4xl relative z-10 animate-in zoom-in-95 ${theme === 'dark' ? 'bg-[#0A0A0A] border-white/10 shadow-black' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between mb-10">
              <h2 className={`text-4xl font-black tracking-tighter uppercase italic ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Campus Neural Registry</h2>
              <button onClick={() => setIsNewTalkModalOpen(false)} className="p-4 hover:bg-white/5 rounded-full transition-colors"><X className="w-8 h-8" /></button>
            </div>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto no-scrollbar">
              {allUsers.filter(u => u.id !== user.id).map(u => (
                <button key={u.id} onClick={() => { setActiveTalkId(u.id); setIsNewTalkModalOpen(false); }} className={`w-full flex items-center gap-8 p-8 rounded-[2.5rem] transition-all border border-transparent ${theme === 'dark' ? 'hover:bg-white/5 hover:border-white/5' : 'hover:bg-slate-50 hover:border-slate-100'}`}>
                  <img src={u.avatar} className="w-20 h-20 rounded-[1.5rem] shadow-2xl border-4 border-white/5" alt="" />
                  <div className="flex-1 text-left">
                    <p className={`font-black text-xl tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{u.name}</p>
                    <p className="text-xs text-indigo-500 font-black uppercase tracking-[0.3em] mt-1">{u.major} • Year {u.year || 'PRO'}</p>
                  </div>
                  <ChevronRight className="w-8 h-8 text-slate-800 opacity-20" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
