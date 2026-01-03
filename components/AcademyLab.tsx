
import React, { useState } from 'react';
import { 
  Sparkles, 
  PenTool, 
  Calendar, 
  BookOpen, 
  Zap, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Send,
  HelpCircle,
  Award,
  ChevronRight,
  Target,
  FlaskConical
} from 'lucide-react';
import { User, Deadline } from '../types';
import { getAcademicAssistance } from '../services/gemini';
import Whiteboard from './Whiteboard';

const MOCK_DEADLINES: Deadline[] = [
  { id: '1', course: 'CS301', title: 'Data Structures Report', dueDate: 'Today, 11:59 PM', priority: 'High', completed: false },
  { id: '2', course: 'PHY201', title: 'Quantum Lab 4', dueDate: 'Tomorrow', priority: 'Medium', completed: false },
];

export default function AcademyLab({ user, theme }: { user: User, theme: 'dark' | 'light' }) {
  const [activeTab, setActiveTab] = useState<'tutor' | 'whiteboard' | 'deadlines'>('tutor');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [tutorMode, setTutorMode] = useState<'solver' | 'deep' | 'guide'>('solver');

  const handleAskAi = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    const modeContext = {
      solver: "Act as a direct doubt solver. Give concise, logical steps to a solution.",
      deep: "Act as a deep-dive professor. Explain the theory, history, and broader implications.",
      guide: "Act as a campus academic guide. Focus on resources, study tips, and scheduling."
    }[tutorMode];
    
    const context = `${modeContext}. Student Profile: ${user.major} major, Year ${user.year}. Currently discussing academic topics.`;
    const result = await getAcademicAssistance(aiPrompt, context);
    setAiResponse(result);
    setIsAiLoading(false);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-1000 pb-20">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
        <div>
          <h1 className={`text-6xl font-black tracking-tighter italic uppercase leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Academy Lab</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px] mt-4 ml-1">Accelerated Academic Intelligence</p>
        </div>
        <div className={`flex p-2 rounded-[2.5rem] border shadow-4xl ${theme === 'dark' ? 'bg-[#111]/80 backdrop-blur border-white/5 shadow-black' : 'bg-white border-slate-200 shadow-indigo-100'}`}>
          {[
            { id: 'tutor', icon: Sparkles, label: 'AI Partner' },
            { id: 'whiteboard', icon: FlaskConical, label: 'Theory Lab' },
            { id: 'deadlines', icon: Target, label: 'The Pulse' },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`flex items-center gap-3 px-8 py-4 rounded-[2rem] transition-all text-[11px] font-black uppercase tracking-widest ${activeTab === t.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30' : 'text-slate-500 hover:text-indigo-500'}`}
            >
              <t.icon className="w-5 h-5" />
              <span className="hidden md:inline">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 min-h-[70vh]">
        <div className="lg:col-span-8 space-y-10">
          {activeTab === 'tutor' && (
            <div className={`rounded-[3.5rem] border flex flex-col h-full shadow-4xl overflow-hidden animate-in zoom-in-95 duration-500 ${theme === 'dark' ? 'bg-[#0A0A0A] border-white/5' : 'bg-white border-slate-200'}`}>
              <div className="p-10 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-600/30">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className={`text-2xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>BAATE Neural Mentor</h3>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500">Gemini 3 Pro Reasoning</p>
                  </div>
                </div>
                <div className="flex gap-2 p-1.5 rounded-2xl bg-white/5 border border-white/5">
                   {(['solver', 'deep', 'guide'] as const).map(mode => (
                     <button 
                       key={mode} 
                       onClick={() => setTutorMode(mode)} 
                       className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${tutorMode === mode ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                     >
                       {mode}
                     </button>
                   ))}
                </div>
              </div>

              <div className="flex-1 p-10 overflow-y-auto space-y-8 no-scrollbar max-h-[500px]">
                {!aiResponse && !isAiLoading ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-30 space-y-6 py-20">
                    <div className="w-24 h-24 rounded-full border-4 border-dashed border-indigo-500/20 flex items-center justify-center">
                       <HelpCircle className="w-12 h-12 text-indigo-500" />
                    </div>
                    <p className={`text-sm font-black uppercase tracking-[0.3em] max-w-sm leading-loose ${theme === 'dark' ? 'text-white' : 'text-slate-600'}`}>Input your inquiry to initiate deep academic synthesis.</p>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {aiPrompt && (
                      <div className="flex justify-end">
                        <div className={`px-8 py-5 rounded-[2.5rem] rounded-tr-none text-sm font-medium max-w-[85%] border shadow-xl ${theme === 'dark' ? 'bg-white/5 border-white/5 text-slate-300' : 'bg-slate-50 border-slate-100 text-slate-700'}`}>
                          {aiPrompt}
                        </div>
                      </div>
                    )}
                    {(isAiLoading || aiResponse) && (
                      <div className="flex justify-start gap-6">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shrink-0 shadow-lg">
                          <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <div className={`px-8 py-6 rounded-[2.5rem] rounded-tl-none text-sm font-medium max-w-[85%] shadow-3xl leading-relaxed ${theme === 'dark' ? 'bg-indigo-600/5 border border-indigo-600/20 text-slate-100' : 'bg-indigo-50 border-indigo-100 text-slate-800'}`}>
                          {isAiLoading ? (
                             <div className="flex gap-2 py-2">
                               <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
                               <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-150"></div>
                               <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-300"></div>
                             </div>
                          ) : (
                            <div className={`prose prose-sm max-w-none ${theme === 'dark' ? 'prose-invert' : 'prose-indigo'}`}>
                              <p className="whitespace-pre-wrap">{aiResponse}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="p-10 pt-0">
                <div className={`p-3 rounded-[2.5rem] flex items-center gap-4 border focus-within:ring-4 ring-indigo-500/10 transition-all shadow-3xl ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'}`}>
                  <input 
                    type="text" 
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAskAi()}
                    placeholder="Describe a problem, theorem, or research gap..."
                    className={`flex-1 bg-transparent border-none outline-none px-6 py-4 text-sm font-medium ${theme === 'dark' ? 'text-white placeholder:text-slate-700' : 'text-slate-900 placeholder:text-slate-400'}`}
                  />
                  <button 
                    onClick={handleAskAi}
                    disabled={isAiLoading || !aiPrompt.trim()}
                    className={`p-5 rounded-[1.8rem] transition-all shadow-2xl disabled:opacity-50 ${theme === 'dark' ? 'bg-indigo-600 text-white hover:bg-indigo-500' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
                  >
                    <Send className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'whiteboard' && (
            <div className={`rounded-[3.5rem] border h-full overflow-hidden shadow-4xl animate-in fade-in duration-500 ${theme === 'dark' ? 'bg-[#0A0A0A] border-white/5' : 'bg-white border-slate-200'}`}>
               <Whiteboard />
            </div>
          )}

          {activeTab === 'deadlines' && (
            <div className="space-y-6 animate-in slide-in-from-bottom-8 duration-700">
               {MOCK_DEADLINES.map(d => (
                 <div key={d.id} className={`border rounded-[3.5rem] p-10 flex items-center justify-between hover:border-indigo-500/30 transition-all group shadow-4xl ${theme === 'dark' ? 'bg-[#0A0A0A] border-white/5' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center gap-8">
                      <div className={`p-6 rounded-3xl shadow-xl ${d.completed ? 'bg-emerald-500/10 text-emerald-500' : d.priority === 'High' ? 'bg-rose-500/10 text-rose-500' : 'bg-indigo-500/10 text-indigo-500'}`}>
                        {d.completed ? <CheckCircle2 className="w-8 h-8" /> : <Clock className="w-8 h-8" />}
                      </div>
                      <div>
                        <h4 className={`text-3xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'} ${d.completed ? 'line-through opacity-40' : ''}`}>{d.title}</h4>
                        <div className="flex items-center gap-6 mt-3">
                          <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500">{d.course}</span>
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{d.dueDate}</span>
                        </div>
                      </div>
                    </div>
                    <button className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${d.completed ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white hover:scale-105'}`}>
                      {d.completed ? 'Success' : 'Resolve'}
                    </button>
                 </div>
               ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-10">
          <div className={`rounded-[3.5rem] p-12 border shadow-4xl relative overflow-hidden group ${theme === 'dark' ? 'bg-[#0A0A0A] border-white/5' : 'bg-white border-slate-200'}`}>
            <div className="relative z-10">
              <Award className="w-14 h-14 text-indigo-500 mb-8" />
              <h3 className={`text-3xl font-black tracking-tighter uppercase italic mb-6 leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>SCHOLAR STATUS</h3>
              <div className="space-y-6">
                {[
                  { label: 'Neural Activity', val: 'Top 2%' },
                  { label: 'Tutoring XP', val: '+450' },
                  { label: 'Notes Shared', val: '12' },
                ].map(item => (
                  <div key={item.label} className={`flex items-center justify-between py-4 border-b ${theme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
                    <span className="text-[11px] font-black uppercase tracking-widest text-slate-500">{item.label}</span>
                    <span className={`text-sm font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{item.val}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-600/5 rounded-full blur-[100px] -mr-24 -mt-24"></div>
          </div>

          <div className="bg-indigo-600 rounded-[3.5rem] p-12 shadow-4xl shadow-indigo-600/30 text-white relative overflow-hidden">
             <BookOpen className="w-14 h-14 text-white/50 mb-8" />
             <h3 className="text-3xl font-black tracking-tighter uppercase italic mb-4 leading-none">Shared<br />Library</h3>
             <p className="text-indigo-100 text-sm font-medium mb-10 leading-relaxed opacity-80">Download 2,400+ community verified notes and past exam papers.</p>
             <button className="w-full bg-white text-black font-black py-6 rounded-3xl hover:scale-105 transition-all shadow-2xl shadow-indigo-900/20 uppercase text-xs tracking-widest">
               Access Vault
             </button>
             <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-[100px]"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
