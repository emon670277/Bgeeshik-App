import React, { useState } from 'react';
import { AdminUser, Member, School, EventItem, Transaction, BannerSlide } from '../types';
import { ShieldCheck, Users, School as SchoolIcon, Calendar, Wallet, Database, UserPlus, Trash2, X, Plus } from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  currentAdmin: AdminUser;
  admins: AdminUser[];
  onAddAdmin: (admin: AdminUser) => void;
  onOpenSqlGuide: () => void;
  members: Member[];
  schools: School[];
  events: EventItem[];
  transactions: Transaction[];
  banners: BannerSlide[];
  onAddBanner: (banner: BannerSlide) => void;
  onDeleteBanner: (id: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  currentAdmin,
  admins,
  onAddAdmin,
  onOpenSqlGuide,
  members,
  schools,
  events,
  transactions,
  banners,
  onAddBanner,
  onDeleteBanner,
}) => {
  const [subName, setSubName] = useState('');
  const [subPhone, setSubPhone] = useState('');
  const [subPin, setSubPin] = useState('');
  const [isSubAdminModalOpen, setIsSubAdminModalOpen] = useState(false);

  // New Banner Form
  const [bTitle, setBTitle] = useState('');
  const [bSubtitle, setBSubtitle] = useState('');
  const [bImage, setBImage] = useState('https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1600&q=80');
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);

  if (!isOpen) return null;

  const handleCreateSubAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName || !subPhone || !subPin) return;

    const newSub: AdminUser = {
      id: `admin_${Date.now()}`,
      name: subName,
      phone: subPhone,
      pin: subPin,
      role: 'sub'
    };

    onAddAdmin(newSub);
    setSubName('');
    setSubPhone('');
    setSubPin('');
    setIsSubAdminModalOpen(false);
  };

  const handleCreateBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bTitle || !bImage) return;

    const newB: BannerSlide = {
      id: `b_${Date.now()}`,
      title: bTitle,
      subtitle: bSubtitle,
      image: bImage
    };

    onAddBanner(newB);
    setBTitle('');
    setBSubtitle('');
    setIsBannerModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-orange-200 dark:border-gray-800 flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 p-6 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">এডমিন কন্ট্রোল প্যানেল</h3>
              <p className="text-xs text-orange-100 mt-0.5">
                স্বাগতম, {currentAdmin.name} ({currentAdmin.role === 'master' ? 'মাস্টার এডমিন' : 'সাব এডমিন'})
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-8 flex-1">
          
          {/* Quick Actions Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={onOpenSqlGuide}
              className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-300 hover:bg-blue-100 transition flex items-center gap-3 font-semibold text-sm shadow-sm"
            >
              <div className="p-3 bg-blue-600 text-white rounded-xl">
                <Database className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div>গুগল শিট ও SQL ডিডিএল গাইড</div>
                <div className="text-xs text-gray-500 font-normal">ডেটাবেজ ও টেবিল কোড দেখুন</div>
              </div>
            </button>

            {currentAdmin.role === 'master' && (
              <button
                onClick={() => setIsSubAdminModalOpen(true)}
                className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900 text-orange-700 dark:text-orange-300 hover:bg-orange-100 transition flex items-center gap-3 font-semibold text-sm shadow-sm"
              >
                <div className="p-3 bg-orange-600 text-white rounded-xl">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div>নতুন সাব-এডমিন যুক্ত করুন</div>
                  <div className="text-xs text-gray-500 font-normal">নম্বর ও পিন দিয়ে সাব-এডমিন বানান</div>
                </div>
              </button>
            )}
          </div>

          {/* Sub-Admins List (Master Only) */}
          {currentAdmin.role === 'master' && (
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 space-y-4">
              <h4 className="font-bold text-gray-900 dark:text-white text-sm">সকল এডমিন ও সাব-এডমিন তালিকা ({admins.length} জন)</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {admins.map(adm => (
                  <div key={adm.id} className="p-3 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 flex items-center justify-between shadow-sm">
                    <div>
                      <div className="font-bold text-xs text-gray-900 dark:text-white">{adm.name}</div>
                      <div className="text-[11px] text-gray-500">{adm.phone} • {adm.role === 'master' ? 'মাস্টার এডমিন' : 'সাব এডমিন'}</div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      adm.role === 'master' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {adm.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Banner Slider Manager */}
          <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-gray-900 dark:text-white text-sm">হোম পেজ ব্যানার স্লাইডার ম্যানেজমেন্ট ({banners.length} টি)</h4>
              <button
                onClick={() => setIsBannerModalOpen(true)}
                className="px-4 py-2 bg-orange-600 text-white rounded-xl text-xs font-bold hover:bg-orange-700 transition flex items-center gap-1.5 shadow"
              >
                <Plus className="w-4 h-4" />
                <span>নতুন ব্যানার যুক্ত করুন</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {banners.map(b => (
                <div key={b.id} className="relative h-32 rounded-2xl overflow-hidden shadow group border border-gray-200 dark:border-gray-700">
                  <img src={b.image} alt={b.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 p-3 flex flex-col justify-between text-white">
                    <div className="text-xs font-bold truncate">{b.title}</div>
                    <button
                      onClick={() => onDeleteBanner(b.id)}
                      className="self-end p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Overview Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-orange-50 dark:bg-orange-950/30 rounded-2xl border border-orange-200 text-center">
              <div className="text-2xl font-extrabold text-orange-600">{members.length}</div>
              <div className="text-xs text-gray-500 font-medium mt-1">সদস্যবৃন্দ</div>
            </div>
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 text-center">
              <div className="text-2xl font-extrabold text-emerald-600">{schools.length}</div>
              <div className="text-xs text-gray-500 font-medium mt-1">বিদ্যালয়</div>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-200 text-center">
              <div className="text-2xl font-extrabold text-blue-600">{events.length}</div>
              <div className="text-xs text-gray-500 font-medium mt-1">ইভেন্ট</div>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-950/30 rounded-2xl border border-purple-200 text-center">
              <div className="text-2xl font-extrabold text-purple-600">{transactions.length}</div>
              <div className="text-xs text-gray-500 font-medium mt-1">লেনদেন</div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between shrink-0">
          <span className="text-xs text-gray-500">সম্পূর্ণ কন্ট্রোল প্যানেল অ্যাক্টিভ</span>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 text-gray-800 dark:text-white font-medium rounded-xl text-xs transition"
          >
            বন্ধ করুন
          </button>
        </div>

        {/* Sub-Admin Modal */}
        {isSubAdminModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-orange-200">
              <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-6 text-white text-center">
                <h3 className="text-xl font-bold">নতুন সাব-এডমিন যুক্ত করুন</h3>
              </div>
              <form onSubmit={handleCreateSubAdmin} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">নাম</label>
                  <input type="text" value={subName} onChange={e => setSubName(e.target.value)} placeholder="সাব-এডমিনের নাম" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">মোবাইল নম্বর</label>
                  <input type="text" value={subPhone} onChange={e => setSubPhone(e.target.value)} placeholder="018xxxxxxxx" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">সিক্রেট পিন / পাসওয়ার্ড</label>
                  <input type="password" value={subPin} onChange={e => setSubPin(e.target.value)} placeholder="পাসওয়ার্ড" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setIsSubAdminModalOpen(false)} className="flex-1 py-2.5 bg-gray-200 rounded-xl text-sm">বাতিল</button>
                  <button type="submit" className="flex-1 py-2.5 bg-orange-600 text-white font-semibold rounded-xl text-sm">সংরক্ষণ</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Banner Modal */}
        {isBannerModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-orange-200">
              <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-6 text-white text-center">
                <h3 className="text-xl font-bold">নতুন ব্যানার যুক্ত করুন</h3>
              </div>
              <form onSubmit={handleCreateBanner} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">টাইটেল</label>
                  <input type="text" value={bTitle} onChange={e => setBTitle(e.target.value)} placeholder="ব্যানার টাইটেল" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">সাবটাইটেল</label>
                  <input type="text" value={bSubtitle} onChange={e => setBSubtitle(e.target.value)} placeholder="উপ-শিরোনাম" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ছবির URL</label>
                  <input type="text" value={bImage} onChange={e => setBImage(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setIsBannerModalOpen(false)} className="flex-1 py-2.5 bg-gray-200 rounded-xl text-sm">বাতিল</button>
                  <button type="submit" className="flex-1 py-2.5 bg-orange-600 text-white font-semibold rounded-xl text-sm">সংরক্ষণ</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
