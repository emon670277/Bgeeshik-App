import React, { useState } from 'react';
import { Member, AdminUser } from '../types';
import { Users, Search, Phone, Droplet, Award, Plus, Trash2, Edit3 } from 'lucide-react';

interface MembersSectionProps {
  members: Member[];
  currentAdmin: AdminUser | null;
  onAddMember: (member: Member) => void;
  onDeleteMember: (id: string) => void;
}

export const MembersSection: React.FC<MembersSectionProps> = ({
  members,
  currentAdmin,
  onAddMember,
  onDeleteMember,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [bloodFilter, setBloodFilter] = useState('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form state for adding member
  const [newName, setNewName] = useState('');
  const [newPosition, setNewPosition] = useState('');
  const [newBlood, setNewBlood] = useState('A+');
  const [newPhone, setNewPhone] = useState('');
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80');

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.phone.includes(searchQuery);
    const matchesBlood = bloodFilter === 'ALL' || m.bloodGroup === bloodFilter;
    return matchesSearch && matchesBlood;
  });

  const handleCreateMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPosition || !newPhone) return;

    const newMem: Member = {
      id: `m_${Date.now()}`,
      name: newName,
      position: newPosition,
      bloodGroup: newBlood,
      phone: newPhone,
      image: newImage,
    };

    onAddMember(newMem);
    setNewName('');
    setNewPosition('');
    setNewPhone('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      {/* Header Bar */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-2">
            <Users className="w-4 h-4" />
            <span>সংগঠনের শক্তি</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">কার্যকরী পরিষদ সদস্যবৃন্দ ({members.length} জন)</h2>
          <p className="text-orange-100 text-xs sm:text-sm mt-1">
            বাগীশিক উ.মা সংসদের সকল সম্মানিত সদস্যের তথ্য, পদবী ও রক্তদাতা তালিকা
          </p>
        </div>

        {currentAdmin && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-2.5 bg-white text-orange-700 hover:bg-orange-50 font-bold rounded-xl shadow-lg transition flex items-center gap-2 text-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>নতুন সদস্য যোগ করুন</span>
          </button>
        )}
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-md border border-orange-100 dark:border-gray-700 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="নাম, পদ বা নাম্বার দিয়ে খুঁজুন..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 shrink-0">ব্লাড গ্রুপ:</span>
          {['ALL', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
            <button
              key={bg}
              onClick={() => setBloodFilter(bg)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                bloodFilter === bg
                  ? 'bg-orange-600 text-white shadow'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
              }`}
            >
              {bg === 'ALL' ? 'সকল' : bg}
            </button>
          ))}
        </div>
      </div>

      {/* Members Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMembers.map((member, idx) => (
          <div
            key={member.id}
            className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg border border-orange-100 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              {/* Member photo with gradient ring */}
              <div className="relative h-56 overflow-hidden bg-gradient-to-tr from-orange-500 to-amber-500">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Blood Group Badge */}
                <span className="absolute top-3 right-3 px-2.5 py-1 bg-red-600 text-white text-xs font-bold rounded-full shadow-md flex items-center gap-1">
                  <Droplet className="w-3 h-3 fill-current" />
                  {member.bloodGroup}
                </span>

                {/* Serial Badge */}
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/40 backdrop-blur-md text-white text-[11px] font-semibold rounded-full">
                  #{idx + 1}
                </span>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="inline-block px-2.5 py-0.5 bg-orange-600/90 backdrop-blur-md text-[11px] font-semibold rounded-md mb-1">
                    {member.position}
                  </span>
                  <h3 className="text-lg font-bold drop-shadow">{member.name}</h3>
                </div>
              </div>

              {member.bio && (
                <div className="p-4 text-xs text-gray-600 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                  {member.bio}
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 flex items-center justify-between gap-2 border-t border-gray-100 dark:border-gray-700">
              <a
                href={`tel:${member.phone}`}
                className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-orange-50 dark:bg-orange-950/40 hover:bg-orange-100 dark:hover:bg-orange-900 text-orange-700 dark:text-orange-300 rounded-xl text-xs font-bold transition shadow-sm border border-orange-200 dark:border-orange-800"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{member.phone}</span>
              </a>

              {currentAdmin && (
                <button
                  onClick={() => onDeleteMember(member.id)}
                  title="সদস্য মুছুন"
                  className="p-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 hover:bg-red-100 transition border border-red-200 dark:border-red-900"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-3xl shadow border border-orange-100 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400 font-medium">কোনো সদস্য পাওয়া যায়নি!</p>
        </div>
      )}

      {/* Add Member Modal (Admin) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-orange-200 dark:border-gray-800">
            <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-6 text-white text-center">
              <h3 className="text-xl font-bold">নতুন সদস্য যুক্ত করুন</h3>
              <p className="text-xs text-orange-100 mt-1">কার্যকরী পরিষদে নতুন সদস্য যুক্ত করার ফর্ম</p>
            </div>

            <form onSubmit={handleCreateMember} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">নাম</label>
                <input
                  type="text"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  placeholder="সদস্যের নাম"
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">পদবী</label>
                <input
                  type="text"
                  value={newPosition}
                  onChange={e => setNewPosition(e.target.value)}
                  placeholder="যেমন: কার্যকরী সদস্য / প্রচার সম্পাদক"
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ব্লাড গ্রুপ</label>
                  <select
                    value={newBlood}
                    onChange={e => setNewBlood(e.target.value)}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white"
                  >
                    {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ফোন নম্বর</label>
                  <input
                    type="text"
                    value={newPhone}
                    onChange={e => setNewPhone(e.target.value)}
                    placeholder="017xxxxxxxx"
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ছবির লিংক (URL)</label>
                <input
                  type="text"
                  value={newImage}
                  onChange={e => setNewImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-2.5 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-medium rounded-xl text-sm"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl text-sm shadow-md"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
