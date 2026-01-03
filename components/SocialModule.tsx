
import React, { useState } from 'react';
import { 
  Users, 
  MapPin, 
  Tag, 
  ShoppingBag, 
  Newspaper, 
  Heart,
  Car,
  Search,
  Plus,
  // Added missing icon imports
  Calendar,
  MessageSquare
} from 'lucide-react';
import { User, Event, TextbookListing } from '../types';

const MOCK_EVENTS: Event[] = [
  { id: 'e1', title: 'Homecoming Tailgate', type: 'Social', date: 'Oct 26, 2:00 PM', location: 'South Parking Lot', description: 'Free burgers and sodas for all verified students! Go Owls!', attendees: 245 },
  { id: 'e2', title: 'Python Workshop', type: 'Academic', date: 'Oct 28, 6:00 PM', location: 'Engineering Lab 4', description: 'Learn advanced data visualization with Matplotlib and D3.', attendees: 45 },
];

const MOCK_MARKET: TextbookListing[] = [
  { id: 't1', title: 'Calculus: Early Transcendentals', price: 45, condition: 'Like New', sellerName: 'Jake S.' },
  { id: 't2', title: 'Psychology 101 Binder', price: 15, condition: 'Good', sellerName: 'Maria G.' },
];

export default function SocialModule({ user }: { user: User }) {
  const [activeTab, setActiveTab] = useState<'feed' | 'events' | 'marketplace' | 'clubs'>('feed');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Campus Social</h2>
          <p className="text-slate-500 text-sm">Stay connected with your campus community.</p>
        </div>
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          {[
            { id: 'feed', icon: Newspaper, label: 'Feed' },
            { id: 'events', icon: Calendar, label: 'Events' },
            { id: 'marketplace', icon: ShoppingBag, label: 'Market' },
            { id: 'clubs', icon: Users, label: 'Clubs' }
          ].map(t => (
            <button 
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${activeTab === t.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {activeTab === t.id && <t.icon className="w-4 h-4" />}
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'feed' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <img src={user.avatar} className="w-10 h-10 rounded-full" />
                <button className="flex-1 text-left bg-slate-50 px-4 py-2 rounded-full text-slate-400 text-sm hover:bg-slate-100 transition-all">
                  What's happening on campus?
                </button>
              </div>
              <div className="flex items-center justify-around border-t border-slate-50 pt-4">
                <button className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 text-sm font-semibold transition-colors">
                  <Heart className="w-4 h-4" /> Share Post
                </button>
                <div className="w-px h-4 bg-slate-100"></div>
                <button className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 text-sm font-semibold transition-colors">
                  <Car className="w-4 h-4" /> Coordinate Ride
                </button>
                <div className="w-px h-4 bg-slate-100"></div>
                <button className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 text-sm font-semibold transition-colors">
                  <Tag className="w-4 h-4" /> Student Discount
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {[1, 2].map(i => (
                <div key={i} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                  <div className="p-4 border-b border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src={`https://picsum.photos/seed/user${i}/40/40`} className="w-8 h-8 rounded-full" />
                      <div>
                        <p className="text-sm font-bold text-slate-800">Student Org: {i === 1 ? 'Hackathon Club' : 'Outdoor Society'}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">Verified Organization</p>
                      </div>
                    </div>
                  </div>
                  <img src={`https://picsum.photos/seed/post${i}/800/400`} className="w-full h-64 object-cover" />
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-2">{i === 1 ? 'Registration is open!' : 'Hiking trip to Blue Ridge'}</h3>
                    <p className="text-sm text-slate-600 mb-4">
                      {i === 1 
                        ? 'Join 500+ students for 48 hours of building, learning, and free pizza. All skill levels welcome!'
                        : 'We still have 5 spots left for this weekend trip. Transport provided! Click link in bio to register.'
                      }
                    </p>
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1.5 text-slate-500 hover:text-red-500 transition-colors">
                        <Heart className="w-5 h-5" />
                        <span className="text-sm font-bold">24</span>
                      </button>
                      <button className="flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 transition-colors">
                        <MessageSquare className="w-5 h-5" />
                        <span className="text-sm font-bold">12</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Tag className="w-4 h-4 text-emerald-500" />
                Exclusive Discounts
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'Brewed Awakenings', offer: '15% Off with Student ID', category: 'Food' },
                  { name: 'City Cinema', offer: '$5 Tuesdays', category: 'Entertainment' },
                  { name: 'Flex Gym', offer: '$25/mo Student Rate', category: 'Health' },
                ].map((d, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl hover:bg-emerald-50 transition-colors cursor-pointer group">
                    <p className="text-xs font-bold text-emerald-600 mb-1">{d.category}</p>
                    <h4 className="text-sm font-bold text-slate-800 group-hover:text-emerald-700">{d.name}</h4>
                    <p className="text-[10px] text-slate-400">{d.offer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'events' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_EVENTS.map(event => (
            <div key={event.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
              <div className="h-40 bg-slate-100 relative">
                <img src={`https://picsum.photos/seed/${event.id}/400/200`} className="w-full h-full object-cover" />
                <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg ${event.type === 'Social' ? 'bg-indigo-600' : 'bg-emerald-600'}`}>
                  {event.type}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  {event.date}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{event.title}</h3>
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                  <MapPin className="w-3.5 h-3.5" />
                  {event.location}
                </div>
                <p className="text-sm text-slate-600 line-clamp-2 mb-6">{event.description}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">{event.attendees} attending</span>
                  <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors">
                    Join Event
                  </button>
                </div>
              </div>
            </div>
          ))}
          <div className="border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-12 text-slate-400 hover:border-indigo-300 hover:text-indigo-400 transition-all cursor-pointer">
            <Plus className="w-10 h-10 mb-2" />
            <span className="font-bold">Propose Event</span>
          </div>
        </div>
      )}

      {activeTab === 'marketplace' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Find textbooks, gear, or services..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 rounded-xl outline-none border border-transparent focus:border-indigo-300"
              />
            </div>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
              <Plus className="w-4 h-4" /> Post Item
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_MARKET.map(item => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all">
                <div className="h-48 bg-slate-50 relative">
                  <img src={`https://picsum.photos/seed/market${item.id}/300/300`} className="w-full h-full object-cover" />
                  <span className="absolute bottom-4 right-4 bg-indigo-600 text-white px-3 py-1 rounded-full font-bold shadow-lg">
                    ${item.price}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-slate-800 mb-1 truncate">{item.title}</h4>
                  <p className="text-xs text-slate-500 mb-4">Seller: {item.sellerName} • {item.condition}</p>
                  <button className="w-full py-2 bg-slate-100 hover:bg-indigo-600 hover:text-white rounded-lg text-sm font-bold transition-all">
                    Message Seller
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
