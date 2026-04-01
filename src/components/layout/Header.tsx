import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import {
  Search, Bell, ChevronDown, Menu, LogOut, User,
  Settings, Check, X
} from 'lucide-react';

const Header: React.FC = () => {
  const {
    projects, activeProjectId, setActiveProjectId, activeProject,
    currentPage, notifications, markNotificationRead,
    searchQuery, setSearchQuery, userName, userRole, logout,
    toggleSidebar, sidebarCollapsed
  } = useAppContext();

  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const projectRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (projectRef.current && !projectRef.current.contains(e.target as Node)) setProjectDropdownOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const pageLabels: Record<string, string> = {
    dashboard: 'Dashboard',
    projects: 'Projects',
    productivity: 'Productivity',
    collaboration: 'Collaboration',
    analytics: 'Analytics',
    reports: 'Reports',
    settings: 'Settings',
  };

  return (
    <header className={`fixed top-0 right-0 h-16 bg-white border-b border-gray-200 z-30 flex items-center justify-between px-4 lg:px-6 transition-all duration-300 ${
      sidebarCollapsed ? 'left-[72px]' : 'left-0 lg:left-[240px]'
    }`}>
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="lg:hidden text-gray-500 hover:text-gray-700">
          <Menu className="w-5 h-5" />
        </button>

        {/* Project Switcher */}
        <div ref={projectRef} className="relative">
          <button
            onClick={() => setProjectDropdownOpen(!projectDropdownOpen)}
            className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors min-w-[200px]"
          >
            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
              activeProject?.status === 'active' ? 'bg-green-500' :
              activeProject?.status === 'completed' ? 'bg-blue-500' :
              activeProject?.status === 'on-hold' ? 'bg-yellow-500' : 'bg-gray-400'
            }`} />
            <span className="text-sm font-medium text-gray-800 truncate">{activeProject?.name || 'Select Project'}</span>
            <ChevronDown className="w-4 h-4 text-gray-400 ml-auto flex-shrink-0" />
          </button>

          {projectDropdownOpen && (
            <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
              <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Switch Project</div>
              {projects.map(p => (
                <button
                  key={p.id}
                  onClick={() => { setActiveProjectId(p.id); setProjectDropdownOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors ${
                    p.id === activeProjectId ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    p.status === 'active' ? 'bg-green-500' :
                    p.status === 'completed' ? 'bg-blue-500' :
                    p.status === 'on-hold' ? 'bg-yellow-500' : 'bg-gray-400'
                  }`} />
                  <div className="text-left flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-800 truncate">{p.name}</div>
                    <div className="text-xs text-gray-400 capitalize">{p.status} &middot; {p.progress}%</div>
                  </div>
                  {p.id === activeProjectId && <Check className="w-4 h-4 text-[#1E3A8A]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Breadcrumb */}
        <div className="hidden md:flex items-center text-sm text-gray-400">
          <span className="text-gray-500 font-medium">{activeProject?.name}</span>
          <ChevronDown className="w-3 h-3 mx-1 rotate-[-90deg]" />
          <span className="text-gray-700 font-medium">{pageLabels[currentPage]}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 w-64 focus-within:ring-2 focus-within:ring-[#1E3A8A]/20 focus-within:border-[#1E3A8A]/30 transition-all">
          <Search className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="bg-transparent text-sm text-gray-700 outline-none w-full placeholder-gray-400"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center min-w-[18px] h-[18px]">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute top-full right-0 mt-1 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <span className="font-semibold text-gray-800 text-sm">Notifications</span>
                <span className="text-xs text-[#1E3A8A] font-medium">{unreadCount} new</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map(n => (
                  <button
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-50 ${
                      !n.read ? 'bg-blue-50/50' : ''
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {!n.read && <div className="w-2 h-2 rounded-full bg-[#1E3A8A] mt-1.5 flex-shrink-0" />}
                      <div className={!n.read ? '' : 'ml-4'}>
                        <p className="text-sm text-gray-700">{n.text}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div ref={userRef} className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] rounded-full flex items-center justify-center text-white text-sm font-bold">
              {userName.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="hidden md:block text-left">
              <div className="text-sm font-medium text-gray-800">{userName}</div>
              <div className="text-xs text-gray-400">{userRole}</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden md:block" />
          </button>

          {userMenuOpen && (
            <div className="absolute top-full right-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
              <div className="px-4 py-2 border-b border-gray-100">
                <div className="text-sm font-medium text-gray-800">{userName}</div>
                <div className="text-xs text-gray-400">{userRole}</div>
              </div>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                <User className="w-4 h-4" /> Profile
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                <Settings className="w-4 h-4" /> Settings
              </button>
              <div className="border-t border-gray-100 mt-1 pt-1">
                <button
                  onClick={() => { logout(); setUserMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
