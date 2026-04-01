import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import {
  MessageSquare, Users, ListTodo, FolderOpen, Send, Paperclip,
  Hash, Plus, Search, Filter, Calendar, User, CheckSquare, Square,
  File, Folder, Download, MoreHorizontal, ChevronRight
} from 'lucide-react';

const channels = [
  { id: 'c1', name: 'general', unread: 3 },
  { id: 'c2', name: 'assembly-line-a', unread: 1 },
  { id: 'c3', name: 'quality-issues', unread: 0 },
  { id: 'c4', name: 'improvements', unread: 5 },
  { id: 'c5', name: 'announcements', unread: 0 },
];

const messages = [
  { id: 'm1', user: 'Sarah Chen', time: '10:32 AM', text: 'Good morning team! The OEE report for last week is ready for review.' },
  { id: 'm2', user: 'James Wilson', time: '10:35 AM', text: 'Thanks Sarah. I noticed the availability dropped on Line B. @Maria can you check the maintenance logs?' },
  { id: 'm3', user: 'Maria Garcia', time: '10:41 AM', text: 'Looking into it now. There was an unplanned stoppage at Station 7 on Thursday.' },
  { id: 'm4', user: 'David Kim', time: '10:45 AM', text: 'I have the sensor data from that incident. The temperature readings were abnormal 30 minutes before the stoppage.' },
  { id: 'm5', user: 'Sarah Chen', time: '10:48 AM', text: 'Great catch David. Let\'s add this to our predictive maintenance backlog. Can you create a Gemba observation for it?' },
];

const tasks = [
  { id: 't1', title: 'Review weekly OEE report', assignee: 'Sarah Chen', due: '2026-04-01', done: false, priority: 'high' },
  { id: 't2', title: 'Update SOP for welding station', assignee: 'James Wilson', due: '2026-04-03', done: false, priority: 'medium' },
  { id: 't3', title: 'Schedule calibration for gauges', assignee: 'Maria Garcia', due: '2026-04-02', done: true, priority: 'low' },
  { id: 't4', title: 'Prepare training materials', assignee: 'Emily Zhang', due: '2026-04-05', done: false, priority: 'medium' },
  { id: 't5', title: 'Conduct 5S audit on Line A', assignee: 'David Kim', due: '2026-04-04', done: false, priority: 'high' },
  { id: 't6', title: 'Order replacement sensors', assignee: 'Tom Brown', due: '2026-04-01', done: true, priority: 'low' },
];

const documents = [
  { id: 'd1', name: 'Assembly Line A - SOP v3.2', type: 'file', ext: 'pdf', size: '2.4 MB', modified: '2026-03-28' },
  { id: 'd2', name: 'Quality Reports', type: 'folder', items: 12, modified: '2026-03-30' },
  { id: 'd3', name: 'OEE Dashboard Template', type: 'file', ext: 'xlsx', size: '1.1 MB', modified: '2026-03-25' },
  { id: 'd4', name: 'Training Materials', type: 'folder', items: 8, modified: '2026-03-27' },
  { id: 'd5', name: 'VSM Current State - Line A', type: 'file', ext: 'pdf', size: '3.8 MB', modified: '2026-03-29' },
  { id: 'd6', name: 'Improvement Proposals', type: 'folder', items: 5, modified: '2026-03-31' },
  { id: 'd7', name: 'Maintenance Schedule Q2', type: 'file', ext: 'xlsx', size: '890 KB', modified: '2026-03-20' },
];

const tabs = [
  { id: 'chat', label: 'Team Chat', icon: MessageSquare },
  { id: 'workspace', label: 'Workspace', icon: Users },
  { id: 'tasks', label: 'Tasks', icon: ListTodo },
  { id: 'documents', label: 'Documents', icon: FolderOpen },
];

const Collaboration: React.FC = () => {
  const { collaborationTab, setCollaborationTab, activeProject } = useAppContext();
  const [chatMessage, setChatMessage] = useState('');
  const [activeChannel, setActiveChannel] = useState('c1');
  const [taskFilter, setTaskFilter] = useState('all');
  const [taskList, setTaskList] = useState(tasks);

  const toggleTask = (id: string) => {
    setTaskList(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const filteredTasks = taskList.filter(t => {
    if (taskFilter === 'done') return t.done;
    if (taskFilter === 'pending') return !t.done;
    return true;
  });

  const sendMessage = () => {
    if (!chatMessage.trim()) return;
    setChatMessage('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Collaboration</h2>
        <p className="text-sm text-gray-500 mt-0.5">Team communication and project workspace</p>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1 bg-gray-100 rounded-lg p-1">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setCollaborationTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                collaborationTab === tab.id ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {collaborationTab === 'chat' && (
        <div className="bg-white rounded-xl border border-gray-200 flex h-[500px]">
          {/* Channels */}
          <div className="w-56 border-r border-gray-200 flex flex-col">
            <div className="p-3 border-b border-gray-100">
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Channels</h4>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
              {channels.map(ch => (
                <button
                  key={ch.id}
                  onClick={() => setActiveChannel(ch.id)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                    activeChannel === ch.id ? 'bg-[#1E3A8A] text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Hash className="w-4 h-4 flex-shrink-0 opacity-60" />
                  <span className="flex-1 text-left truncate">{ch.name}</span>
                  {ch.unread > 0 && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      activeChannel === ch.id ? 'bg-white/20 text-white' : 'bg-[#1E3A8A] text-white'
                    }`}>{ch.unread}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            <div className="p-4 border-b border-gray-100 flex items-center gap-2">
              <Hash className="w-4 h-4 text-gray-400" />
              <span className="font-semibold text-gray-800">{channels.find(c => c.id === activeChannel)?.name}</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className="flex gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {msg.user.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-800">{msg.user}</span>
                      <span className="text-xs text-gray-400">{msg.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-0.5">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-gray-100">
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={e => setChatMessage(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 bg-transparent text-sm outline-none"
                />
                <button className="text-gray-400 hover:text-gray-600"><Paperclip className="w-4 h-4" /></button>
                <button onClick={sendMessage} className="text-[#1E3A8A] hover:text-[#1E40AF]"><Send className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>
      )}

      {collaborationTab === 'workspace' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{activeProject?.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{activeProject?.description}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
              activeProject?.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
            }`}>{activeProject?.status}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-xs text-gray-400 mb-1">Progress</div>
              <div className="text-xl font-bold text-gray-900">{activeProject?.progress}%</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="h-2 rounded-full bg-[#1E3A8A]" style={{ width: `${activeProject?.progress}%` }} />
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-xs text-gray-400 mb-1">Timeline</div>
              <div className="text-sm font-medium text-gray-800">{activeProject?.startDate} — {activeProject?.endDate}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-xs text-gray-400 mb-1">Team Size</div>
              <div className="text-xl font-bold text-gray-900">{activeProject?.members.length}</div>
            </div>
          </div>
          <h4 className="font-semibold text-gray-800 mb-3">Team Members</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeProject?.members.map(m => (
              <div key={m.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {m.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-800">{m.name}</div>
                  <div className="text-xs text-gray-400">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {collaborationTab === 'tasks' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {['all', 'pending', 'done'].map(f => (
                <button key={f} onClick={() => setTaskFilter(f)} className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize transition-colors ${
                  taskFilter === f ? 'bg-[#1E3A8A] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}>{f}</button>
              ))}
            </div>
            <button className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Task
            </button>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
            {filteredTasks.map(t => (
              <div key={t.id} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition-colors">
                <button onClick={() => toggleTask(t.id)} className="text-gray-400 hover:text-[#1E3A8A]">
                  {t.done ? <CheckSquare className="w-5 h-5 text-green-500" /> : <Square className="w-5 h-5" />}
                </button>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-medium ${t.done ? 'line-through text-gray-400' : 'text-gray-800'}`}>{t.title}</div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xs text-gray-400 flex items-center gap-1"><User className="w-3 h-3" />{t.assignee}</span>
                    <span className="text-xs text-gray-400 flex items-center gap-1"><Calendar className="w-3 h-3" />{t.due}</span>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${
                  t.priority === 'high' ? 'bg-red-100 text-red-700' : t.priority === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                }`}>{t.priority}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {collaborationTab === 'documents' && (
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Folder className="w-4 h-4" /> <span className="font-medium text-gray-800">{activeProject?.name}</span>
            </div>
            <button className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" /> Upload
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {documents.map(doc => (
              <div key={doc.id} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  doc.type === 'folder' ? 'bg-amber-100' : doc.ext === 'pdf' ? 'bg-red-100' : 'bg-green-100'
                }`}>
                  {doc.type === 'folder' ? <Folder className="w-5 h-5 text-amber-600" /> : <File className="w-5 h-5 text-gray-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-800">{doc.name}</div>
                  <div className="text-xs text-gray-400">
                    {doc.type === 'folder' ? `${doc.items} items` : `${doc.ext?.toUpperCase()} · ${doc.size}`} · Modified {doc.modified}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {doc.type === 'file' && (
                    <button className="text-gray-400 hover:text-[#1E3A8A]"><Download className="w-4 h-4" /></button>
                  )}
                  <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Collaboration;
