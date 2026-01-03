
import React from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Plus } from 'lucide-react';
import { User } from '../types';

const MOCK_POSTS = [
  { 
    id: 1, 
    user: 'sarah_miller', 
    avatar: 'https://picsum.photos/seed/sarah/50/50', 
    image: 'https://picsum.photos/seed/post1/600/600',
    likes: '1,243',
    caption: 'Sunset at the student center is unmatched. 🌅 #campuslife #vibes',
    time: '2 HOURS AGO'
  },
  { 
    id: 2, 
    user: 'mike_ross_dev', 
    avatar: 'https://picsum.photos/seed/mike/50/50', 
    image: 'https://picsum.photos/seed/post2/600/400',
    likes: '458',
    caption: 'Late night coding session in the engineering lab. Anyone else still up? ☕️💻',
    time: '5 HOURS AGO'
  },
  { 
    id: 3, 
    user: 'university_owls', 
    avatar: 'https://picsum.photos/seed/uni/50/50', 
    image: 'https://picsum.photos/seed/post3/600/700',
    likes: '2,901',
    caption: 'Game day is here! Meet us at the stadium at 6 PM. Go Owls! 🦉🏈',
    time: '9 HOURS AGO'
  }
];

const STORIES = [
  { id: 1, user: 'Your Story', avatar: 'https://picsum.photos/seed/alex/150/150', isMine: true },
  { id: 2, user: 'sarah_m', avatar: 'https://picsum.photos/seed/s/150/150' },
  { id: 3, user: 'mike_r', avatar: 'https://picsum.photos/seed/m/150/150' },
  { id: 4, user: 'emily_q', avatar: 'https://picsum.photos/seed/e/150/150' },
  { id: 5, user: 'jake_z', avatar: 'https://picsum.photos/seed/j/150/150' },
  { id: 6, user: 'lisa_h', avatar: 'https://picsum.photos/seed/l/150/150' },
];

export default function Feed({ user }: { user: User }) {
  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* Stories Row */}
      <div className="flex gap-4 overflow-x-auto pb-4 px-4 no-scrollbar">
        {STORIES.map(story => (
          <div key={story.id} className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group">
            <div className={`w-16 h-16 rounded-full p-0.5 border-2 ${story.isMine ? 'border-slate-200' : 'border-indigo-500'} group-hover:scale-105 transition-transform`}>
              <div className="relative w-full h-full">
                <img src={story.avatar} className="w-full h-full rounded-full object-cover border-2 border-white" alt={story.user} />
                {story.isMine && (
                  <div className="absolute bottom-0 right-0 bg-indigo-600 text-white rounded-full p-0.5 border-2 border-white">
                    <Plus className="w-3 h-3" />
                  </div>
                )}
              </div>
            </div>
            <span className="text-[10px] font-bold text-slate-500 truncate w-16 text-center">{story.user}</span>
          </div>
        ))}
      </div>

      {/* Posts List */}
      <div className="space-y-10">
        {MOCK_POSTS.map(post => (
          <article key={post.id} className="bg-white rounded-2xl md:border border-slate-100 overflow-hidden shadow-sm">
            {/* Post Header */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full p-0.5 bg-gradient-to-tr from-amber-400 to-fuchsia-600">
                  <img src={post.avatar} className="w-full h-full rounded-full border-2 border-white object-cover" alt={post.user} />
                </div>
                <span className="font-bold text-sm text-slate-900">{post.user}</span>
              </div>
              <button className="text-slate-400 hover:text-slate-900 transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            {/* Post Image */}
            <div className="relative aspect-square md:aspect-auto">
               <img src={post.image} className="w-full h-full object-cover" alt="Post content" />
            </div>

            {/* Post Actions */}
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button className="text-slate-900 hover:text-red-500 transition-colors"><Heart className="w-6 h-6" /></button>
                  <button className="text-slate-900 hover:text-indigo-600 transition-colors"><MessageCircle className="w-6 h-6" /></button>
                  <button className="text-slate-900 hover:text-indigo-600 transition-colors"><Send className="w-6 h-6" /></button>
                </div>
                <button className="text-slate-900 hover:text-indigo-600 transition-colors"><Bookmark className="w-6 h-6" /></button>
              </div>

              <div>
                <span className="font-black text-sm text-slate-900">{post.likes} likes</span>
              </div>

              <div className="text-sm leading-relaxed">
                <span className="font-black mr-2">{post.user}</span>
                <span className="text-slate-700">{post.caption}</span>
              </div>

              <button className="text-slate-400 text-xs font-bold block">View all 12 comments</button>
              <span className="text-slate-300 text-[10px] font-black tracking-widest">{post.time}</span>
            </div>
            
            {/* Quick Comment */}
            <div className="hidden md:flex items-center p-4 border-t border-slate-50">
              <input type="text" placeholder="Add a comment..." className="flex-1 bg-transparent border-none outline-none text-sm font-medium" />
              <button className="text-indigo-600 font-black text-sm disabled:opacity-50">Post</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
