import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import {
  Users, Shield, Bell, Cog, Plus, X, Search,
  Edit2, Trash2, Check, ChevronDown
} from 'lucide-react';

const tabs = [
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'rbac', label: 'Roles & Access', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'system', label: 'System Config', icon: Cog },
];

const mockUsers = [
  { id: 'u1', name: 'Sarah Chen', email: 'sarah@company.com', role: 'Admin', status: 'active', lastLogin: '2026-03-31' },
  { id: 'u2', name: 'James Wilson', email: 'james@company.com', role: 'Manager', status: 'active', lastLogin: '2026-03-31' },
  { id: 'u3', name: 'Maria Garcia', email: 'maria@company.com', role: 'Engineer', status: 'active', lastLogin: '2026-03-30' },
  { id: 'u4', name: 'David Kim', email: 'david@company.com', role: 'Engineer', status: 'active', lastLogin: '2026-03-29' },
  { id: 'u5', name: 'Emily Zhang', email: 'emily@company.com', role: 'Manager', status: 'active', lastLogin: '2026-03-31' },
  { id: 'u6', name: 'Robert Taylor', email: 'robert@company.com', role: 'Director', status: 'active', lastLogin: '2026-03-28' },
  { id: 'u7', name: 'Lisa Park', email: 'lisa@company.com', role: 'Observer', status: 'inactive', lastLogin: '2026-03-15' },
  { id: 'u8', name: 'Tom Brown', email: 'tom@company.com', role: 'Engineer', status: 'active', lastLogin: '2026-03-30' },
];

const roles = [
  { name: 'Admin', description: 'Full system access', permissions: ['All modules', 'User management', 'System config', 'Reports', 'Delete data'], users: 1, color: 'bg-red-100 text-red-700' },
  { name: 'Director', description: 'Project oversight and approval', permissions: ['All modules', 'Reports', 'Approve changes', 'View analytics'], users: 1, color: 'bg-purple-100 text-purple-700' },
  { name: 'Manager', description: 'Project and team management', permissions: ['Productivity', 'Collaboration', 'Analytics', 'Reports', 'Manage team'], users: 2, color: 'bg-blue-100 text-blue-700' },
  { name: 'Engineer', description: 'Execute tasks and log data', permissions: ['Productivity', 'Collaboration', 'View analytics', 'Log observations'], users: 3, color: 'bg-emerald-100 text-emerald-700' },
  { name: 'Observer', description: 'View-only access', permissions: ['View dashboard', 'View reports', 'View analytics'], users: 1, color: 'bg-gray-100 text-gray-600' },
];

const Settings: React.FC = () => {
  const { userName } = useAppContext();
  const [activeTab, setActiveTab] = useState('users');
  const [userSearch, setUserSearch] = useState('');
  const [showAddUser, setShowAddUser] = useState(false);

  const [notifSettings, setNotifSettings] = useState({
    emailAlerts: true,
    pushNotifications: true,
    weeklyDigest: true,
    taskAssignment: true,
    projectUpdates: true,
    oeeAlerts: true,
    defectAlerts: true,
    maintenanceReminders: false,
  });

  const [sysConfig, setSysConfig] = useState({
    companyName: 'Acme Manufacturing Corp.',
    timezone: 'UTC+8',
    dateFormat: 'YYYY-MM-DD',
    language: 'English',
    oeeTarget: '85',
    defectTarget: '0.5',
    dataRetention: '365',
    autoBackup: true,
  });

  const filteredUsers = mockUsers.filter(u =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const toggleNotif = (key: string) => {
    setNotifSettings(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Settings</h2>
        <p className="text-sm text-gray-500 mt-0.5">System configuration and user management</p>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1 bg-gray-100 rounded-lg p-1">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                activeTab === tab.id ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* User Management */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center bg-white border border-gray-200 rounded-lg px-3 py-2 w-64 focus-within:ring-2 focus-within:ring-[#1E3A8A]/20">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input type="text" value={userSearch} onChange={e => setUserSearch(e.target.value)} placeholder="Search users..." className="bg-transparent text-sm outline-none w-full" />
            </div>
            <button onClick={() => setShowAddUser(true)} className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add User
            </button>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Role</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Last Login</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(u => (
                  <tr key={u.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {u.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-800">{u.name}</div>
                          <div className="text-xs text-gray-400">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        roles.find(r => r.name === u.role)?.color || 'bg-gray-100 text-gray-600'
                      }`}>{u.role}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        u.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                      }`}>{u.status}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{u.lastLogin}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button className="text-gray-400 hover:text-[#1E3A8A]"><Edit2 className="w-4 h-4" /></button>
                        <button className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {showAddUser && (
            <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowAddUser(false)}>
              <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900">Add New User</h3>
                  <button onClick={() => setShowAddUser(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={e => { e.preventDefault(); setShowAddUser(false); }} className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#1E3A8A]/20" placeholder="Enter full name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#1E3A8A]/20" placeholder="Enter email" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none">
                      {roles.map(r => <option key={r.name} value={r.name}>{r.name}</option>)}
                    </select>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="submit" className="flex-1 py-2.5 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors">Add User</button>
                    <button type="button" onClick={() => setShowAddUser(false)} className="px-6 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* RBAC */}
      {activeTab === 'rbac' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roles.map((role, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${role.color}`}>{role.name}</span>
                <span className="text-xs text-gray-400">{role.users} users</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">{role.description}</p>
              <div className="space-y-1.5">
                {role.permissions.map((p, j) => (
                  <div key={j} className="flex items-center gap-2 text-xs text-gray-600">
                    <Check className="w-3.5 h-3.5 text-green-500" />
                    {p}
                  </div>
                ))}
              </div>
              <button className="mt-4 text-xs text-[#1E3A8A] font-medium hover:underline flex items-center gap-1">
                <Edit2 className="w-3 h-3" /> Edit Permissions
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Notifications */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h3 className="font-semibold text-gray-800 mb-2">Notification Preferences</h3>
          {Object.entries(notifSettings).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div>
                <div className="text-sm font-medium text-gray-800 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                <div className="text-xs text-gray-400">Receive notifications for {key.replace(/([A-Z])/g, ' $1').toLowerCase().trim()}</div>
              </div>
              <button
                onClick={() => toggleNotif(key)}
                className={`relative w-11 h-6 rounded-full transition-colors ${value ? 'bg-[#1E3A8A]' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${value ? 'left-[22px]' : 'left-0.5'}`} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* System Config */}
      {activeTab === 'system' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-800 mb-6">System Configuration</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <input type="text" value={sysConfig.companyName} onChange={e => setSysConfig({ ...sysConfig, companyName: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#1E3A8A]/20" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
              <select value={sysConfig.timezone} onChange={e => setSysConfig({ ...sysConfig, timezone: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none">
                <option>UTC+8</option><option>UTC+0</option><option>UTC-5</option><option>UTC+1</option><option>UTC+9</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Format</label>
              <select value={sysConfig.dateFormat} onChange={e => setSysConfig({ ...sysConfig, dateFormat: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none">
                <option>YYYY-MM-DD</option><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
              <select value={sysConfig.language} onChange={e => setSysConfig({ ...sysConfig, language: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none">
                <option>English</option><option>Chinese</option><option>Japanese</option><option>Korean</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">OEE Target (%)</label>
              <input type="number" value={sysConfig.oeeTarget} onChange={e => setSysConfig({ ...sysConfig, oeeTarget: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#1E3A8A]/20" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Defect Rate Target (%)</label>
              <input type="number" value={sysConfig.defectTarget} onChange={e => setSysConfig({ ...sysConfig, defectTarget: e.target.value })} step="0.1" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#1E3A8A]/20" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Data Retention (days)</label>
              <input type="number" value={sysConfig.dataRetention} onChange={e => setSysConfig({ ...sysConfig, dataRetention: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#1E3A8A]/20" />
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <div className="text-sm font-medium text-gray-700">Auto Backup</div>
                <div className="text-xs text-gray-400">Automatically backup data daily</div>
              </div>
              <button
                onClick={() => setSysConfig({ ...sysConfig, autoBackup: !sysConfig.autoBackup })}
                className={`relative w-11 h-6 rounded-full transition-colors ${sysConfig.autoBackup ? 'bg-[#1E3A8A]' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${sysConfig.autoBackup ? 'left-[22px]' : 'left-0.5'}`} />
              </button>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-gray-100 flex gap-3">
            <button className="px-6 py-2.5 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors">
              Save Changes
            </button>
            <button className="px-6 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">
              Reset to Defaults
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
