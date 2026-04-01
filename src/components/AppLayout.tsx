import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import LoginPage from '@/components/LoginPage';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import Dashboard from '@/pages/Dashboard';
import Projects from '@/pages/Projects';
import Productivity from '@/pages/Productivity';
import Collaboration from '@/pages/Collaboration';
import Analytics from '@/pages/Analytics';
import Reports from '@/pages/Reports';
import Settings from '@/pages/Settings';

const AppLayout: React.FC = () => {
  const { isLoggedIn, currentPage, sidebarCollapsed } = useAppContext();

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'projects': return <Projects />;
      case 'productivity': return <Productivity />;
      case 'collaboration': return <Collaboration />;
      case 'analytics': return <Analytics />;
      case 'reports': return <Reports />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main
        className={`pt-16 min-h-screen transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[240px]'
        }`}
      >
        <div className="p-4 lg:p-6 max-w-[1600px]">
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
