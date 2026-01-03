
import React, { useState } from 'react';
import { 
  Search, 
  Phone, 
  Video, 
  MoreVertical, 
  Send, 
  Mic, 
  Image as ImageIcon, 
  Smile,
  Circle,
  Camera,
  MessageSquare,
  // Fix: Added missing icons
  X,
  MessageCircle
} from 'lucide-react';
import { User, Message } from '../types';

const MOCK_CHATS = [
  { id: 'c1', name: 'sarah_miller', lastMsg: 'Sent a photo', time: '10:30 AM', unread: 2, avatar: 'https://picsum.photos/seed/sarah/50/50', online: true },
  { id: 'c2', name: 'mike_ross_dev', lastMsg: 'Did you finish the lab?', time: 'Yesterday', unread: 0, avatar: 'https://picsum.photos/seed/mike/50/50', online: false },
  { id: 'c3', name: 'emily_q', lastMsg: 'Thanks!', time: 'Yesterday', unread: 0, avatar: 'https://picsum.photos/seed/e/50/50', online: true },
];

export default function CommunicationModule({ user }: { user: User }) {
  const [selectedChat, setSelectedChat] = useState(MOCK_CHATS[0]);
  const [messages, setMessages] = useState<Message[]>([
    { id: 'm1', senderId: 'u2', senderName: 'Sarah', text: 'Hey, are you going to the game today?', timestamp: Date.now() - 3600000 },
    { id: 'm2', senderId: 'u1', senderName: 'Alex', text: 'Definitely! Sitting in the student section.', timestamp: Date.now() - 3000000, isMe: true },
    { id: 'm3', senderId: 'u2', senderName: 'Sarah', text: 'Sweet! Catch you there.', timestamp: Date.now() - 2400000 },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: `m${messages.length + 1}`, senderId: user.id, senderName: user.name, text: input, timestamp: Date.now(), isMe: true }]);
    setInput('');
  };

  return (
    <div className="h-[calc(100vh-140px)] md:h-[calc(100vh-100px)] flex flex-col md:flex-row gap-4 px-4 overflow-hidden">
      {/* Inbox List */}
      <div className={`w-full md:w-80 shrink-0 flex flex-col ${selectedChat ? 'hidden md:flex' : 'flex'}`}>
        <div className="flex items-center justify-between py-4">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">{user.name.split(' ')[0]}</h2>
          <button className="text-indigo-600"><Camera className="w-6 h-6" /></button>
        </div>
        <div className="relative mb-4">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
           <input type="text" placeholder="Search chats..." className="w-full pl-10 pr-4 py-3 bg-slate-100 rounded-2xl text-sm font-medium outline-none" />
        </div>
        <div className="flex-1 overflow-y-auto space-y-1">
          {MOCK_CHATS.map(chat => (
            <button key={chat.id} onClick={() => setSelectedChat(chat)} className={`w-full flex items-center gap-4 p-4 rounded-3xl transition-all ${selectedChat?.id === chat.id ? 'bg-indigo-50' : 'hover:bg-slate-50'}`}>
              <div className="relative">
                <img src={chat.avatar} className="w-14 h-14 rounded-full object-cover border-2 border-white" alt={chat.name} />
                {chat.online && <span className="absolute bottom-1 right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>}
              </div>
              <div className="flex-1 text-left">
                <h4 className="font-black text-sm text-slate-900 truncate">{chat.name}</h4>
                <p className={`text-xs truncate ${chat.unread > 0 ? 'text-slate-900 font-black' : 'text-slate-500'}`}>{chat.lastMsg} • {chat.time}</p>
              </div>
              {chat.unread > 0 && <div className="bg-indigo-600 w-2 h-2 rounded-full"></div>}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Box */}
      {selectedChat ? (
        <div className="flex-1 flex flex-col bg-slate-50 rounded-[40px] overflow-hidden border border-white shadow-sm">
          <div className="p-5 flex items-center justify-between bg-white/50 backdrop-blur-sm border-b border-white">
            <div className="flex items-center gap-3">
              {/* Fix: Added X icon usage */}
              <button onClick={() => setSelectedChat(null as any)} className="md:hidden"><X /></button>
              <img src={selectedChat.avatar} className="w-10 h-10 rounded-full object-cover" alt="" />
              <div>
                <h3 className="font-black text-sm text-slate-900">{selectedChat.name}</h3>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{selectedChat.online ? 'Active Now' : 'Last seen 2h ago'}</span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-slate-900">
               <Phone className="w-5 h-5" />
               <Video className="w-6 h-6" />
               <MoreVertical className="w-5 h-5" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-5 py-3 rounded-[24px] shadow-sm text-sm font-medium ${m.isMe ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-slate-800 rounded-tl-none'}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-white/50 backdrop-blur-sm">
            <div className="flex items-center gap-2 bg-white rounded-full p-2 border border-slate-100 focus-within:ring-2 ring-indigo-100 transition-all">
               <button className="p-2 bg-indigo-600 text-white rounded-full"><Camera className="w-5 h-5" /></button>
               <input 
                 value={input} onChange={(e) => setInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                 placeholder="Message..." className="flex-1 bg-transparent px-2 outline-none text-sm font-medium" 
               />
               <button className="p-2 text-slate-400"><ImageIcon className="w-5 h-5" /></button>
               <button className="p-2 text-slate-400"><Smile className="w-5 h-5" /></button>
               <button onClick={sendMessage} className="p-2 text-indigo-600 font-black px-4">Send</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 flex-col items-center justify-center text-center p-12 space-y-4 bg-slate-50 rounded-[40px]">
           <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl">
              {/* Fix: Added MessageCircle icon usage */}
              <MessageCircle className="w-10 h-10 text-indigo-600" />
           </div>
           <h3 className="text-2xl font-black text-slate-900">Your Messages</h3>
           <p className="text-slate-500 font-medium max-w-xs">Send private photos and messages to a friend or group.</p>
           <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-black shadow-lg shadow-indigo-100">New Message</button>
        </div>
      )}
    </div>
  );
}
