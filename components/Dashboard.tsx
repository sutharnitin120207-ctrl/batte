
import React from 'react';
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  BookOpen, 
  CheckCircle2, 
  TrendingUp,
  Award
} from 'lucide-react';
import { User, Deadline } from '../types';

const MOCK_DEADLINES: Deadline[] = [
  { id: '1', course: 'CS301', title: 'Algorithm Analysis Report', dueDate: 'Today, 11:59 PM', priority: 'High', completed: false },
  { id: '2', course: 'MAT202', title: 'Problem Set 4', dueDate: 'Tomorrow', priority: 'Medium', completed: false },
  { id: '3', course: 'CS405', title: 'Project Proposal', dueDate: 'Oct 24', priority: 'Low', completed: true },
];

export default function Dashboard({ user, setActiveView }: { user: User, setActiveView: (v: any) => void }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Welcome back, {user.name}! 👋</h1>
          <p className="text-slate-500 mt-1">Here's what's happening in your campus community today.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveView('academic')}
            className="flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-lg font-medium hover:bg-indigo-100 transition-colors"
          >
            Track Deadlines
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Academics */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-bold text-slate-800">Upcoming Deadlines</h2>
              </div>
              <span className="text-xs font-semibold text-slate-400 bg-slate-50 px-2 py-1 rounded">3 ACTIVE</span>
            </div>
            <div className="space-y-3">
              {MOCK_DEADLINES.map((d) => (
                <div key={d.id} className="group flex items-center justify-between p-4 rounded-xl border border-slate-50 bg-slate-50 hover:bg-white hover:border-indigo-100 hover:shadow-md transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${d.completed ? 'bg-green-100 text-green-600' : d.priority === 'High' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                      {d.completed ? <CheckCircle2 className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className={`font-semibold ${d.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>{d.title}</h4>
                      <p className="text-sm text-slate-500">{d.course} • {d.dueDate}</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold ${d.priority === 'High' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                    {d.priority}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-6 shadow-lg text-white">
              <TrendingUp className="w-8 h-8 mb-4 opacity-80" />
              <h3 className="text-xl font-bold mb-1">Peer Tutoring</h3>
              <p className="text-indigo-100 text-sm mb-4">You have 2 new requests for CS301 help. Help your peers and earn credits!</p>
              <button 
                onClick={() => setActiveView('academic')}
                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                View Requests
              </button>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <Award className="w-8 h-8 mb-4 text-violet-500" />
              <h3 className="text-xl font-bold text-slate-800 mb-1">Achievements</h3>
              <p className="text-slate-500 text-sm mb-4">You're in the top 5% of note contributors this semester! Keep it up.</p>
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-xs font-bold">⭐</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Social & Events */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 h-full">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-500" />
                <h2 className="text-lg font-bold text-slate-800">Campus Events</h2>
              </div>
              <button onClick={() => setActiveView('social')} className="text-xs text-indigo-600 font-semibold hover:underline">See All</button>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Tech Career Fair', time: '10:00 AM', loc: 'Main Hall', type: 'Academic' },
                { title: 'Football: Owls vs Tigers', time: '06:00 PM', loc: 'Stadium', type: 'Social' },
                { title: 'Jazz Night', time: '08:30 PM', loc: 'Student Lounge', type: 'Social' },
              ].map((e, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 shrink-0">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Oct</span>
                    <span className="text-lg font-bold text-slate-800 leading-none">{20 + idx}</span>
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-800">{e.title}</h5>
                    <p className="text-xs text-slate-500">{e.time} • {e.loc}</p>
                    <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold ${e.type === 'Academic' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'}`}>
                      {e.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            <hr className="my-6 border-slate-100" />
            
            <div className="bg-slate-50 rounded-xl p-4">
              <h4 className="text-sm font-bold text-slate-800 mb-2">Campus Buzz</h4>
              <p className="text-xs text-slate-500 leading-relaxed italic">
                "The library coffee shop is giving out free pastries after 9 PM today! 🥐☕️"
              </p>
              <div className="flex items-center gap-2 mt-3">
                <img src="https://picsum.photos/seed/p1/30/30" className="w-5 h-5 rounded-full" />
                <span className="text-[10px] text-slate-400 font-medium">Shared by Sarah Miller</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
