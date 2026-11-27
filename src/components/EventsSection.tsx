import React, { useState } from 'react';
import { EventItem, AdminUser, Transaction } from '../types';
import { Calendar, MapPin, Plus, Trash2, ArrowLeft, Wallet, TrendingUp, TrendingDown, Sparkles } from 'lucide-react';

interface EventsSectionProps {
  events: EventItem[];
  transactions: Transaction[];
  currentAdmin: AdminUser | null;
  onAddEvent: (event: EventItem) => void;
  onDeleteEvent: (id: string) => void;
  onNavigateToEconomyWithEvent?: (eventId: string) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({
  events,
  transactions,
  currentAdmin,
  onAddEvent,
  onDeleteEvent,
  onNavigateToEconomyWithEvent,
}) => {
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Event Form
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('২০২৬-০৩-০১');
  const [location, setLocation] = useState('শ্রীমঙ্গল');
  const [description, setDescription] = useState('');
  const [img1, setImg1] = useState('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80');
  const [img2, setImg2] = useState('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80');

  const selectedEvent = events.find(e => e.id === selectedEventId);

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    const newEv: EventItem = {
      id: `ev_${Date.now()}`,
      title,
      date,
      location,
      description,
      images: [img1, img2].filter(Boolean),
      incomeTotal: 0,
      expenseTotal: 0
    };

    onAddEvent(newEv);
    setTitle('');
    setDescription('');
    setIsAddModalOpen(false);
  };

  // If Detail View (Facebook Post Style)
  if (selectedEvent) {
    const eventTransactions = transactions.filter(t => t.eventId === selectedEvent.id);
    const eventIncome = eventTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, selectedEvent.incomeTotal);
    const eventExpense = eventTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, selectedEvent.expenseTotal);

    return (
      <div className="space-y-6 animate-fadeIn pb-20 max-w-4xl mx-auto">
        <button
          onClick={() => setSelectedEventId(null)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white rounded-xl text-xs font-bold transition shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>সকল ইভেন্টের তালিকায় ফিরে যান</span>
        </button>

        {/* Facebook Post Style Card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-orange-100 dark:border-gray-700">
          
          {/* Post Header */}
          <div className="p-6 sm:p-8 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 text-white flex items-center justify-center font-bold text-xl shadow-lg">
                ॐ
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-base">বাগীশিক উ.মা সংসদ</h3>
                <p className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{selectedEvent.date}</span>
                  <span>•</span>
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{selectedEvent.location}</span>
                </p>
              </div>
            </div>

            <span className="px-3 py-1 bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 text-xs font-bold rounded-full">
              অফিসিয়াল ইভেন্ট
            </span>
          </div>

          {/* Post Title */}
          <div className="px-6 sm:px-8 pt-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white leading-tight">
              {selectedEvent.title}
            </h2>
          </div>

          {/* Post Image Gallery (Facebook style) */}
          <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {selectedEvent.images.map((img, idx) => (
              <div key={idx} className="relative h-72 rounded-2xl overflow-hidden shadow-lg group">
                <img src={img} alt="Event Gallery" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>

          {/* Post Description */}
          <div className="px-6 sm:px-8 pb-8 text-gray-700 dark:text-gray-300 text-base leading-relaxed whitespace-pre-line border-b border-gray-100 dark:border-gray-700">
            {selectedEvent.description}
          </div>

          {/* Premium Bottom Buttons: Income & Expense Account */}
          <div className="p-6 sm:p-8 bg-gray-50 dark:bg-gray-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="w-full sm:w-auto flex items-center gap-4">
              <div className="px-4 py-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex-1 sm:flex-none">
                <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> আয় হিসাব
                </div>
                <div className="text-lg font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
                  ৳ {eventIncome.toLocaleString()}
                </div>
              </div>

              <div className="px-4 py-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-2xl flex-1 sm:flex-none">
                <div className="text-[11px] text-red-600 font-semibold flex items-center gap-1">
                  <TrendingDown className="w-3.5 h-3.5" /> ব্যয় হিসাব
                </div>
                <div className="text-lg font-extrabold text-red-700 dark:text-red-300 mt-0.5">
                  ৳ {eventExpense.toLocaleString()}
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigateToEconomyWithEvent?.(selectedEvent.id)}
              className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 hover:opacity-95 text-white font-bold rounded-2xl shadow-xl transition flex items-center justify-center gap-2 text-sm"
            >
              <Wallet className="w-4 h-4" />
              <span>সম্পূর্ণ হিসাব ও ভাউচার দেখুন</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  // Events Cards Grid View
  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-2">
            <Calendar className="w-4 h-4" />
            <span>কার্যক্রম ও উৎসব</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">ইভেন্ট ও সামাজিক কার্যক্রম ({events.length} টি)</h2>
          <p className="text-orange-100 text-xs sm:text-sm mt-1">
            সংগঠনের সকল বার্ষিক অনুষ্ঠান, পূজা, সেমিনার ও আয়-ব্যয়ের বিবরণী
          </p>
        </div>

        {currentAdmin && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-2.5 bg-white text-orange-700 hover:bg-orange-50 font-bold rounded-xl shadow-lg transition flex items-center gap-2 text-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>নতুন ইভেন্ট যোগ করুন</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map(event => (
          <div
            key={event.id}
            onClick={() => setSelectedEventId(event.id)}
            className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg border border-orange-100 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="relative h-52 overflow-hidden bg-gradient-to-tr from-orange-600 to-amber-500">
                <img
                  src={event.images[0] || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80'}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                <span className="absolute top-3 right-3 px-3 py-1 bg-orange-600 text-white text-xs font-bold rounded-full shadow-md">
                  {event.date}
                </span>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="text-xl font-bold drop-shadow line-clamp-1">{event.title}</h3>
                  <p className="flex items-center gap-1 text-xs text-orange-100 mt-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{event.location}</span>
                  </p>
                </div>
              </div>

              <div className="p-6">
                <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 flex items-center justify-between border-t border-gray-100 dark:border-gray-700">
              <span className="text-xs font-bold text-orange-600 dark:text-orange-400 group-hover:translate-x-1 transition">
                ফেসবুক স্টাইল পোস্ট দেখুন →
              </span>

              {currentAdmin && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteEvent(event.id);
                  }}
                  className="p-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 hover:bg-red-100 transition border border-red-200 dark:border-red-900"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Event Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-orange-200">
            <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-6 text-white text-center">
              <h3 className="text-xl font-bold">নতুন ইভেন্ট যুক্ত করুন</h3>
            </div>
            <form onSubmit={handleCreateEvent} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ইভেন্টের টাইটেল</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="যেমন: বার্ষিক ক্রীড়া প্রতিযোগিতা" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">তারিখ</label>
                  <input type="text" value={date} onChange={e => setDate(e.target.value)} placeholder="২০২৬-০৩-০১" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">লোকেশন</label>
                  <input type="text" value={location} onChange={e => setLocation(e.target.value)} placeholder="শ্রীমঙ্গল" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">বিবরণ (Description)</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} rows={4} placeholder="ইভেন্টের বিস্তারিত বর্ণনা..." className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ছবির URL ১</label>
                  <input type="text" value={img1} onChange={e => setImg1(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ছবির URL ২</label>
                  <input type="text" value={img2} onChange={e => setImg2(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 py-2.5 bg-gray-200 rounded-xl text-sm">বাতিল</button>
                <button type="submit" className="flex-1 py-2.5 bg-orange-600 text-white font-semibold rounded-xl text-sm">সংরক্ষণ করুন</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
