
import React from 'react';
import { Users, Plus, Globe, Shield, MessageCircle, ChevronRight, Sparkles } from 'lucide-react';
import { User } from '../types';

const MY_CIRCLES = [
  { id: 1, name: 'CS Department', members: '1.2k', type: 'Public', image: 'https://picsum.photos/seed/cs/100/100', unread: 5 },
  { id: 2, name: 'Photography Club', members: '450', type: 'Public', image: 'https://picsum.photos/seed/photo/100/100', unread: 0 },
  { id: 3, name: 'Study Group: Algorithms', members: '8', type: 'Private', image: 'https://picsum.photos/seed/study/100/100', unread: 2 },
];

export default function Circles({ user }: { user: User }) {
  return (
    <div className="px-4 pb-20 md:pb-6 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Circles</h2>
          <p className="text-slate-500 font-bold">Groups & communities you belong to.</p>
        </div>
        <button className="bg-slate-900 text-white p-3 rounded-full hover:bg-indigo-600 transition-all shadow-lg">
          <Plus className="w-6 h-6" />
        </button>
      </div>

      {/* Suggested for You (AI powered feel) */}
      <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-indigo-200" />
            <h3 className="font-black text-lg">Circle Recommendation</h3>
          </div>
          <h4 className="text-2xl font-black leading-tight mb-2">Join "AI Innovators"</h4>
          <p className="text-indigo-100 text-sm font-medium mb-6">Based on your interests in Computer Science and UI Design.</p>
          <button className="bg-white text-indigo-600 px-6 py-3 rounded-2xl font-black text-sm hover:scale-105 transition-transform">
            Join Circle
          </button>
        </div>
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Your Circles</h3>
        {MY_CIRCLES.map(circle => (
          <div key={circle.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border-2 border-transparent hover:border-slate-100 hover:bg-white transition-all cursor-pointer group">
            <img src={circle.image} className="w-16 h-16 rounded-2xl object-cover" alt={circle.name} />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h4 className="font-black text-slate-900">{circle.name}</h4>
                {circle.type === 'Private' ? <Shield className="w-3 h-3 text-slate-400" /> : <Globe className="w-3 h-3 text-slate-400" />}
              </div>
              <p className="text-xs font-bold text-slate-500">{circle.members} members</p>
            </div>
            {circle.unread > 0 && (
               <div className="bg-indigo-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black">
                 {circle.unread}
               </div>
            )}
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:translate-x-1 transition-transform" />
          </div>
        ))}
      </div>

      <div className="space-y-4 pt-6">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Popular Circles</h3>
        <div className="grid grid-cols-2 gap-4">
           {[
             { name: 'Fitness Owls', members: '3k', img: 'https://picsum.photos/seed/gym/200/200' },
             { name: 'Student Foodies', members: '5k', img: 'https://picsum.photos/seed/food/200/200' },
           ].map((pop, i) => (
             <div key={i} className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer">
                <img src={pop.img} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt={pop.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 text-white">
                  <h5 className="font-black text-lg leading-tight">{pop.name}</h5>
                  <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{pop.members} members</p>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
