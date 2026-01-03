
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Zap, Search, MessageSquare, User as UserIcon, ArrowRight, Flame, Layers, 
  Sparkles, X, BookOpen, Sun, Moon, Bell, Play, LogOut, Loader2 
} from 'lucide-react';
import { User, Pulse, Message, Story } from './types';
import PulseStream from './components/PulseStream';
import DiscoverHub from './components/DiscoverHub';
import DirectMessages from './components/DirectMessages';
import ProfileCard from './components/ProfileCard';
import AcademyLab from './components/AcademyLab';
import Reels from './components/Reels';
import CallInterface from './components/CallInterface';

const AI_TUTOR: User = { 
  id: 'ai-tutor', name: 'BAATE AI PRO', handle: 'baate_pro', email: 'ai@baate.edu', 
  major: 'Universal Intelligence', year: 0, 
  avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=baate_pro', 
  courses: ['ALL'], skills: ['Reasoning'], joinedDate: Date.now(),
  followers: [], following: []
};

export default function App() {
  const [activeView, setActiveView] = useState<string>('pulse');
  const [viewedUserId, setViewedUserId] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isLoading, setIsLoading] = useState(false);
  const [activeCall, setActiveCall] = useState<{ peer: User, type: 'audio' | 'video', isAi?: boolean } | null>(null);
  
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([AI_TUTOR]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [pulses, setPulses] = useState<Pulse[]>([]);
  const [stories, setStories] = useState<Story[]>([]);
  const [conversations, setConversations] = useState<Record<string, Message[]>>({});

  const [searchQuery, setSearchQuery] = useState('');

  // Initial Data Loading
  useEffect(() => {
    const savedUsers = localStorage.getItem('baate_registry');
    const savedTheme = localStorage.getItem('baate_theme') as 'dark' | 'light';
    const savedAuth = localStorage.getItem('baate_current_user');
    const savedPulses = localStorage.getItem('baate_pulses');
    const savedStories = localStorage.getItem('baate_stories');
    const savedConvos = localStorage.getItem('baate_conversations');

    if (savedTheme) setTheme(savedTheme);
    if (savedUsers) {
      setRegisteredUsers([AI_TUTOR, ...JSON.parse(savedUsers)]);
    }
    if (savedAuth) {
      setCurrentUser(JSON.parse(savedAuth));
      setIsAuthenticated(true);
    }
    if (savedPulses) setPulses(JSON.parse(savedPulses));
    if (savedStories) setStories(JSON.parse(savedStories));
    if (savedConvos) setConversations(JSON.parse(savedConvos));
  }, []);

  // Sync Global State
  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('baate_registry', JSON.stringify(registeredUsers.filter(u => u.id !== 'ai-tutor')));
      localStorage.setItem('baate_pulses', JSON.stringify(pulses));
      localStorage.setItem('baate_stories', JSON.stringify(stories));
      localStorage.setItem('baate_conversations', JSON.stringify(conversations));
      if (currentUser) localStorage.setItem('baate_current_user', JSON.stringify(currentUser));
    }
  }, [pulses, stories, registeredUsers, conversations, currentUser, isAuthenticated]);

  const loginUser = (user: User) => {
    setCurrentUser(user);
    setRegisteredUsers(prev => {
      const exists = prev.find(u => u.id === user.id);
      return exists ? prev : [...prev, user];
    });
    setIsAuthenticated(true);
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      const existingUser = registeredUsers.find(u => u.email.toLowerCase() === emailInput.toLowerCase());
      if (existingUser) loginUser(existingUser);
      else {
        const newUser: User = {
          id: 'u_' + Math.random().toString(36).substr(2, 9),
          name: nameInput || 'Scholar',
          handle: (nameInput || 'scholar').toLowerCase().replace(/\s/g, '_') + Math.floor(Math.random() * 100),
          bio: 'Campus Explorer 🎓',
          email: emailInput,
          major: 'CS', year: 1,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${emailInput}`,
          courses: [], skills: [], joinedDate: Date.now(),
          followers: [], following: []
        };
        loginUser(newUser);
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleFollow = (targetId: string) => {
    if (!currentUser || currentUser.id === targetId) return;
    setRegisteredUsers(prev => prev.map(u => {
      if (u.id === currentUser.id) {
        const following = u.following.includes(targetId) 
          ? u.following.filter(id => id !== targetId) 
          : [...u.following, targetId];
        const updated = { ...u, following };
        setCurrentUser(updated);
        return updated;
      }
      if (u.id === targetId) {
        const followers = u.followers.includes(currentUser.id)
          ? u.followers.filter(id => id !== currentUser.id)
          : [...u.followers, currentUser.id];
        return { ...u, followers };
      }
      return u;
    }));
  };

  const openUserProfile = (userId: string) => {
    setViewedUserId(userId);
    setActiveView('profile');
    setSearchQuery('');
  };

  const logout = () => {
    localStorage.removeItem('baate_current_user');
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const filteredSearch = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return registeredUsers.filter(u => 
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      u.handle?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, registeredUsers]);

  const initiateCall = (peer: User, type: 'audio' | 'video') => {
    setActiveCall({ peer, type, isAi: peer.id === 'ai-tutor' });
  };

  if (!isAuthenticated) {
    return (
      <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#f8f9fa] text-slate-900'} flex items-center justify-center p-6 transition-colors duration-500`}>
        <div className="max-w-md w-full space-y-12 animate-in fade-in zoom-in duration-1000">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-[2.5rem] bg-indigo-600 shadow-3xl">
              <Zap className="w-12 h-12 text-white fill-white" />
            </div>
            <h1 className="text-7xl font-black tracking-tighter uppercase italic leading-none">BAATE.</h1>
          </div>
          <div className={`p-10 rounded-[3rem] border shadow-2xl ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200'}`}>
            <form onSubmit={handleAuth} className="space-y-6">
              <input type="text" placeholder="Name" value={nameInput} onChange={(e) => setNameInput(e.target.value)} className={`w-full px-8 py-5 rounded-[2rem] outline-none border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/5 focus:border-indigo-500 text-white' : 'bg-white border-slate-200 focus:border-indigo-500 text-black shadow-sm'}`} />
              <input type="email" required placeholder="Email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} className={`w-full px-8 py-5 rounded-[2rem] outline-none border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/5 focus:border-indigo-500 text-white' : 'bg-white border-slate-200 focus:border-indigo-500 text-black shadow-sm'}`} />
              <button type="submit" className="w-full bg-indigo-600 text-white font-black py-5 rounded-[2rem] shadow-2xl uppercase tracking-widest text-xs">Continue</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0A0A0A] text-slate-100' : 'bg-[#f4f7fe] text-[#1a1a1a]'}`}>
      <header className={`h-24 flex items-center justify-between px-6 md:px-12 z-[100] fixed top-0 w-full backdrop-blur-3xl border-b ${theme === 'dark' ? 'bg-[#0A0A0A]/80 border-white/5' : 'bg-white/80 border-slate-200'}`}>
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => { setActiveView('pulse'); setViewedUserId(null); }}>
          <Zap className="w-12 h-12 text-indigo-600 fill-indigo-600" />
          <span className="text-3xl font-black tracking-tighter uppercase italic hidden sm:block">BAATE</span>
        </div>

        <div className="relative flex-1 max-w-xl mx-8">
          <div className={`flex items-center px-8 py-3.5 rounded-full border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/5 focus-within:border-indigo-500' : 'bg-white border-slate-200'}`}>
            <Search className="w-5 h-5 text-slate-500" />
            <input type="text" placeholder="Search people..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="bg-transparent border-none outline-none ml-4 w-full text-sm font-medium" />
          </div>
          {searchQuery && (
            <div className={`absolute top-full mt-4 left-0 w-full rounded-[2rem] border p-4 shadow-4xl z-[200] ${theme === 'dark' ? 'bg-[#111] border-white/10' : 'bg-white border-slate-200'}`}>
               <div className="space-y-2 max-h-60 overflow-y-auto no-scrollbar">
                 {filteredSearch.map(u => (
                   <button key={u.id} onClick={() => openUserProfile(u.id)} className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-white/10 text-left">
                     <img src={u.avatar} className="w-10 h-10 rounded-full" alt="" />
                     <div><p className="text-sm font-black">{u.name}</p><p className="text-[10px] text-indigo-500">@{u.handle}</p></div>
                   </button>
                 ))}
               </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
           <button onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} className="p-4 rounded-2xl bg-white/5"><Sun className="w-6 h-6" /></button>
           <img onClick={() => { setViewedUserId(currentUser!.id); setActiveView('profile'); }} src={currentUser?.avatar} className="w-12 h-12 rounded-full cursor-pointer border-2 border-indigo-600/20" alt="" />
        </div>
      </header>

      <main className="flex-1 pt-32 pb-40 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {activeView === 'pulse' && <PulseStream user={currentUser!} pulses={pulses} setPulses={setPulses} stories={stories} setStories={setStories} onProfileClick={openUserProfile} theme={theme} />}
          {activeView === 'discover' && <DiscoverHub mockUsers={registeredUsers.filter(u => u.id !== currentUser?.id)} following={new Set(currentUser?.following)} onFollow={handleFollow} onProfileClick={openUserProfile} theme={theme} pulses={pulses} />}
          {activeView === 'academy' && <AcademyLab user={currentUser!} theme={theme} />}
          {activeView === 'reels' && <Reels pulses={pulses} setPulses={setPulses} user={currentUser!} theme={theme} />}
          {activeView === 'messages' && <DirectMessages user={currentUser!} conversations={conversations} setConversations={setConversations} allUsers={registeredUsers} onInitiateCall={initiateCall} theme={theme} />}
          {activeView === 'profile' && <ProfileCard key={viewedUserId} user={registeredUsers.find(u => u.id === viewedUserId) || currentUser!} currentUser={currentUser!} onFollow={handleFollow} onLogout={logout} pulses={pulses} theme={theme} onProfileClick={openUserProfile} allUsers={registeredUsers} />}
        </div>
      </main>

      <nav className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-2 p-3 rounded-[3rem] border shadow-4xl ${theme === 'dark' ? 'bg-black/80 border-white/10 shadow-black' : 'bg-white/90 border-slate-200'}`}>
        {[
          { id: 'pulse', icon: Flame }, { id: 'discover', icon: Layers }, 
          { id: 'reels', icon: Play }, { id: 'academy', icon: BookOpen }, 
          { id: 'messages', icon: MessageSquare }, 
          { id: 'profile', icon: UserIcon, onClick: () => setViewedUserId(currentUser!.id) }
        ].map(item => (
          <button key={item.id} onClick={() => { setActiveView(item.id); if(item.onClick) item.onClick(); }} className={`px-6 py-4 rounded-[2.2rem] ${activeView === item.id ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-500'}`}>
            <item.icon className="w-6 h-6" />
          </button>
        ))}
      </nav>

      {activeCall && <CallInterface peer={activeCall.peer} type={activeCall.type} isAi={activeCall.isAi} onClose={() => setActiveCall(null)} />}
    </div>
  );
}
