
import React, { useState } from 'react';
import { 
  MessageCircle, 
  BookOpen, 
  HelpCircle, 
  Share2, 
  PenTool, 
  Search,
  Plus,
  ArrowUpCircle,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { User, ForumPost } from '../types';
import { getAcademicAssistance, summarizeDiscussion } from '../services/gemini';
import Whiteboard from './Whiteboard';

const MOCK_FORUM: ForumPost[] = [
  { 
    id: 'f1', 
    authorId: 'u2', 
    authorName: 'Marcus T.', 
    courseId: 'CS301', 
    title: 'Difficulty with Red-Black Tree Rotations', 
    content: "Can someone explain when exactly a double rotation is needed? I'm getting confused between the cases when the uncle is black vs red.", 
    timestamp: Date.now() - 1000000, 
    likes: 12, 
    // Fixed: Added missing authorId and authorAvatar to satisfy Interaction type
    comments: [
      { 
        id: 'c1', 
        authorId: 'u_prof', 
        authorName: 'Dr. Smith', 
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=drsmith',
        text: "Check page 243 of the CLRS textbook. It breaks it down clearly.", 
        timestamp: Date.now() - 500000 
      }
    ] 
  },
  { 
    id: 'f2', 
    authorId: 'u3', 
    authorName: 'Emily R.', 
    courseId: 'MAT202', 
    title: 'Linear Algebra Study Group?', 
    content: "Is anyone free on Thursday evening to go over the practice midterm? We can meet in the 3rd floor lounge.", 
    timestamp: Date.now() - 2000000, 
    likes: 8, 
    comments: [] 
  },
];

export default function AcademicModule({ user }: { user: User }) {
  const [tab, setTab] = useState<'forum' | 'tutor' | 'resources' | 'whiteboard'>('forum');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [forumPosts, setForumPosts] = useState<ForumPost[]>(MOCK_FORUM);

  const handleAskAi = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    setAiResponse('');
    const context = `The student is currently enrolled in: ${user.courses.join(", ")}. Their major is ${user.major}.`;
    const res = await getAcademicAssistance(aiPrompt, context);
    setAiResponse(res);
    setIsAiLoading(false);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Module Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Academic Hub</h2>
          <p className="text-slate-500 text-sm">Collaborate on coursework and access AI-powered assistance.</p>
        </div>
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setTab('forum')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === 'forum' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Discussions
          </button>
          <button 
            onClick={() => setTab('tutor')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${tab === 'tutor' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Sparkles className="w-4 h-4" />
            AI Tutor
          </button>
          <button 
            onClick={() => setTab('resources')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === 'resources' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Library
          </button>
          <button 
            onClick={() => setTab('whiteboard')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === 'whiteboard' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Board
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        {tab === 'forum' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
            <div className="lg:col-span-2 space-y-4 overflow-y-auto pr-2 pb-10">
              <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex gap-3">
                <img src={user.avatar} className="w-10 h-10 rounded-full" />
                <div className="flex-1">
                  <input 
                    type="text" 
                    placeholder="Start a discussion or ask a question..." 
                    className="w-full bg-slate-50 rounded-lg px-4 py-2 text-sm outline-none border border-transparent focus:border-indigo-300 transition-all"
                  />
                </div>
                <button className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {forumPosts.map(post => (
                <div key={post.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:border-indigo-100 transition-all">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                          {post.authorName.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">{post.authorName}</h4>
                          <span className="text-xs text-slate-400 font-medium px-2 py-0.5 bg-slate-50 rounded uppercase tracking-wider">{post.courseId}</span>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400">2h ago</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{post.title}</h3>
                    <p className="text-slate-600 leading-relaxed mb-6">{post.content}</p>
                    <div className="flex items-center gap-6">
                      <button className="flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 text-sm font-medium transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        {post.comments.length} Comments
                      </button>
                      <button className="flex items-center gap-1.5 text-slate-500 hover:text-red-500 text-sm font-medium transition-colors">
                        <ArrowUpCircle className="w-4 h-4" />
                        {post.likes} Upvotes
                      </button>
                      <button className="ml-auto text-slate-500 hover:text-indigo-600 transition-colors">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="hidden lg:block space-y-6">
              <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-bold">Course Insights</h3>
                </div>
                <p className="text-sm text-slate-400 mb-6">Let AI summarize recent discussions in your courses.</p>
                <div className="space-y-4">
                  {user.courses.map(course => (
                    <button key={course} className="w-full text-left p-3 rounded-xl border border-slate-700 hover:bg-slate-800 transition-all group flex items-center justify-between">
                      <span className="text-sm font-medium">{course}</span>
                      <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'tutor' && (
          <div className="max-w-4xl mx-auto h-full flex flex-col gap-4">
            <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-indigo-50 flex items-center gap-3">
                <div className="bg-indigo-600 p-2 rounded-lg">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">AI Study Companion</h3>
                  <p className="text-xs text-indigo-600 font-medium uppercase tracking-widest">Powered by Gemini</p>
                </div>
              </div>
              
              <div className="flex-1 p-6 overflow-y-auto">
                {!aiResponse && !isAiLoading ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                    <HelpCircle className="w-16 h-16 mb-4 text-slate-300" />
                    <h3 className="text-lg font-bold">Ask anything about your courses</h3>
                    <p className="text-sm max-w-xs">Need help explaining a concept or solving a practice problem? I'm here to help.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {aiPrompt && (
                      <div className="flex justify-end">
                        <div className="bg-indigo-600 text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%]">
                          <p className="text-sm">{aiPrompt}</p>
                        </div>
                      </div>
                    )}
                    {(isAiLoading || aiResponse) && (
                      <div className="flex items-start gap-4">
                        <div className="bg-indigo-100 p-2 rounded-lg shrink-0">
                          <Sparkles className="w-4 h-4 text-indigo-600" />
                        </div>
                        <div className="bg-slate-50 text-slate-800 rounded-2xl rounded-tl-none px-4 py-3 max-w-[80%] shadow-sm">
                          {isAiLoading ? (
                            <div className="flex gap-1">
                              <span className="w-2 h-2 bg-indigo-300 rounded-full animate-bounce"></span>
                              <span className="w-2 h-2 bg-indigo-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                              <span className="w-2 h-2 bg-indigo-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                            </div>
                          ) : (
                            <div className="prose prose-sm prose-indigo">
                              <p className="whitespace-pre-wrap">{aiResponse}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-slate-100">
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAskAi()}
                    placeholder="E.g., Explain the concept of P vs NP in simple terms..."
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  />
                  <button 
                    disabled={isAiLoading}
                    onClick={handleAskAi}
                    className="bg-indigo-600 text-white px-6 rounded-xl font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'resources' && (
          <div className="h-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: 'Data Structures Cheat Sheet', type: 'PDF', size: '1.2 MB', course: 'CS301' },
                { title: 'Linear Algebra Notes (Week 1-6)', type: 'DOC', size: '4.5 MB', course: 'MAT202' },
                { title: 'Final Project Requirements', type: 'PDF', size: '0.8 MB', course: 'CS405' },
                { title: 'Study Guide: Midterm 2', type: 'PPT', size: '8.2 MB', course: 'CS301' },
              ].map((res, i) => (
                <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">{res.type}</span>
                  </div>
                  <h4 className="font-bold text-slate-800 mb-1">{res.title}</h4>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{res.course}</span>
                    <span className="text-[10px] text-slate-400">{res.size}</span>
                  </div>
                </div>
              ))}
              <div className="border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-6 text-slate-400 hover:border-indigo-300 hover:text-indigo-400 transition-all cursor-pointer">
                <Plus className="w-8 h-8 mb-2" />
                <span className="text-sm font-bold">Upload Resource</span>
              </div>
            </div>
          </div>
        )}

        {tab === 'whiteboard' && (
          <div className="h-full bg-white rounded-2xl border border-slate-200 overflow-hidden relative">
            <Whiteboard />
          </div>
        )}
      </div>
    </div>
  );
}
