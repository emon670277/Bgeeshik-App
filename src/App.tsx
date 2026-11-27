import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeOverview } from './components/HomeOverview';
import { MembersSection } from './components/MembersSection';
import { SchoolsSection } from './components/SchoolsSection';
import { EventsSection } from './components/EventsSection';
import { EconomySection } from './components/EconomySection';
import { ContactModal } from './components/ContactModal';
import { DeveloperModal } from './components/DeveloperModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminPanel } from './components/AdminPanel';
import { GoogleSqlGuideModal } from './components/GoogleSqlGuideModal';

import { 
  initialMembers, 
  initialSchools, 
  initialEvents, 
  initialTransactions, 
  initialBanners, 
  initialAdmins 
} from './data/initialData';
import { Member, School, EventItem, Transaction, BannerSlide, AdminUser } from './types';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('bagishik_dark') === 'true';
  });

  const [activeTab, setActiveTab] = useState<string>('home');

  // State with localStorage persistence
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('bagishik_members');
    return saved ? JSON.parse(saved) : initialMembers;
  });

  const [schools, setSchools] = useState<School[]>(() => {
    const saved = localStorage.getItem('bagishik_schools');
    return saved ? JSON.parse(saved) : initialSchools;
  });

  const [events, setEvents] = useState<EventItem[]>(() => {
    const saved = localStorage.getItem('bagishik_events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('bagishik_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [banners, setBanners] = useState<BannerSlide[]>(() => {
    const saved = localStorage.getItem('bagishik_banners');
    return saved ? JSON.parse(saved) : initialBanners;
  });

  const [admins, setAdmins] = useState<AdminUser[]>(() => {
    const saved = localStorage.getItem('bagishik_admins');
    return saved ? JSON.parse(saved) : initialAdmins;
  });

  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(() => {
    const saved = localStorage.getItem('bagishik_current_admin');
    return saved ? JSON.parse(saved) : null;
  });

  // Modals state
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isDeveloperOpen, setIsDeveloperOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isSqlGuideOpen, setIsSqlGuideOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('bagishik_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('bagishik_schools', JSON.stringify(schools));
  }, [schools]);

  useEffect(() => {
    localStorage.setItem('bagishik_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('bagishik_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('bagishik_banners', JSON.stringify(banners));
  }, [banners]);

  useEffect(() => {
    localStorage.setItem('bagishik_admins', JSON.stringify(admins));
  }, [admins]);

  useEffect(() => {
    if (currentAdmin) {
      localStorage.setItem('bagishik_current_admin', JSON.stringify(currentAdmin));
    } else {
      localStorage.removeItem('bagishik_current_admin');
    }
  }, [currentAdmin]);

  useEffect(() => {
    localStorage.setItem('bagishik_dark', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handlers
  const handleAddMember = (m: Member) => setMembers([m, ...members]);
  const handleDeleteMember = (id: string) => setMembers(members.filter(m => m.id !== id));

  const handleAddSchool = (s: School) => setSchools([s, ...schools]);
  const handleUpdateSchool = (updated: School) => {
    setSchools(schools.map(s => s.id === updated.id ? updated : s));
  };
  const handleDeleteSchool = (id: string) => setSchools(schools.filter(s => s.id !== id));

  const handleAddEvent = (ev: EventItem) => setEvents([ev, ...events]);
  const handleDeleteEvent = (id: string) => setEvents(events.filter(e => e.id !== id));

  const handleAddTransaction = (tx: Transaction) => setTransactions([tx, ...transactions]);
  const handleDeleteTransaction = (id: string) => setTransactions(transactions.filter(t => t.id !== id));

  const handleAddBanner = (b: BannerSlide) => setBanners([b, ...banners]);
  const handleDeleteBanner = (id: string) => setBanners(banners.filter(b => b.id !== id));
  const handleAddAdmin = (adm: AdminUser) => setAdmins([...admins, adm]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors font-sans selection:bg-orange-500 selection:text-white">
      {/* Top Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenContact={() => setIsContactOpen(true)}
        onOpenDeveloper={() => setIsDeveloperOpen(true)}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        currentAdmin={currentAdmin}
        onLogoutAdmin={() => setCurrentAdmin(null)}
        onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
      />

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-28">
        {activeTab === 'home' && (
          <HomeOverview
            banners={banners}
            schools={schools}
            members={members}
            events={events}
            transactions={transactions}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'members' && (
          <MembersSection
            members={members}
            currentAdmin={currentAdmin}
            onAddMember={handleAddMember}
            onDeleteMember={handleDeleteMember}
          />
        )}

        {activeTab === 'schools' && (
          <SchoolsSection
            schools={schools}
            currentAdmin={currentAdmin}
            onAddSchool={handleAddSchool}
            onUpdateSchool={handleUpdateSchool}
            onDeleteSchool={handleDeleteSchool}
          />
        )}

        {activeTab === 'events' && (
          <EventsSection
            events={events}
            transactions={transactions}
            currentAdmin={currentAdmin}
            onAddEvent={handleAddEvent}
            onDeleteEvent={handleDeleteEvent}
            onNavigateToEconomyWithEvent={() => setActiveTab('economy')}
          />
        )}

        {activeTab === 'economy' && (
          <EconomySection
            transactions={transactions}
            currentAdmin={currentAdmin}
            onAddTransaction={handleAddTransaction}
            onDeleteTransaction={handleDeleteTransaction}
          />
        )}
      </main>

      {/* Bottom Animated Navigation */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentAdmin={currentAdmin}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
      />

      {/* Modals */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <DeveloperModal isOpen={isDeveloperOpen} onClose={() => setIsDeveloperOpen(false)} />
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        admins={admins}
        onLoginSuccess={(adm) => {
          setCurrentAdmin(adm);
          setIsAdminPanelOpen(true);
        }}
      />
      {currentAdmin && (
        <AdminPanel
          isOpen={isAdminPanelOpen}
          onClose={() => setIsAdminPanelOpen(false)}
          currentAdmin={currentAdmin}
          admins={admins}
          onAddAdmin={handleAddAdmin}
          onOpenSqlGuide={() => setIsSqlGuideOpen(true)}
          members={members}
          schools={schools}
          events={events}
          transactions={transactions}
          banners={banners}
          onAddBanner={handleAddBanner}
          onDeleteBanner={handleDeleteBanner}
        />
      )}
      <GoogleSqlGuideModal isOpen={isSqlGuideOpen} onClose={() => setIsSqlGuideOpen(false)} />
    </div>
  );
}
