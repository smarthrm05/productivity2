import React, { useState } from 'react';
import { useAppContext, Project } from '@/contexts/AppContext';
import {
  Plus, Search, ChevronRight, Users, Calendar, X,
  FolderKanban, ArrowUpRight, MoreHorizontal
} from 'lucide-react';

const statusColors: Record<string, string> = {
  active: 'bg-green-100 text-green-700',
  'on-hold': 'bg-yellow-100 text-yellow-700',
  completed: 'bg-blue-100 text-blue-700',
  planning: 'bg-gray-100 text-gray-600',
};

const impactColors: Record<string, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-amber-100 text-amber-700',
  low: 'bg-green-100 text-green-700',
};

const roleColors: Record<string, string> = {
  'Project Director': 'bg-purple-100 text-purple-700',
  Manager: 'bg-blue-100 text-blue-700',
  Engineer: 'bg-emerald-100 text-emerald-700',
  Observer: 'bg-gray-100 text-gray-600',
};

const Projects: React.FC = () => {
  const { projects, addProject, setActiveProjectId, setCurrentPage } = useAppContext();
  const [showCreate, setShowCreate] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newStart, setNewStart] = useState('');
  const [newEnd, setNewEnd] = useState('');
  const [newStatus, setNewStatus] = useState<Project['status']>('planning');
  const [newImpact, setNewImpact] = useState<Project['impact']>('medium');

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(filter.toLowerCase()) ||
      p.description.toLowerCase().includes(filter.toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addProject({
      name: newName,
      description: newDesc,
      status: newStatus,
      impact: newImpact,
      startDate: newStart || '2026-04-01',
      endDate: newEnd || '2026-12-31',
    });
    setShowCreate(false);
    setNewName(''); setNewDesc(''); setNewStart(''); setNewEnd('');
  };

  if (selectedProject) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <button onClick={() => setSelectedProject(null)} className="hover:text-[#1E3A8A] transition-colors">Projects</button>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-800 font-medium">{selectedProject.name}</span>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{selectedProject.name}</h2>
              <p className="text-gray-500 mt-1 max-w-2xl">{selectedProject.description}</p>
            </div>
            <div className="flex gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusColors[selectedProject.status]}`}>
                {selectedProject.status}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${impactColors[selectedProject.impact]}`}>
                {selectedProject.impact} impact
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-xs text-gray-400 mb-1">Progress</div>
              <div className="text-xl font-bold text-gray-900">{selectedProject.progress}%</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="h-2 rounded-full bg-[#1E3A8A]" style={{ width: `${selectedProject.progress}%` }} />
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-xs text-gray-400 mb-1">Start Date</div>
              <div className="text-lg font-semibold text-gray-900">{selectedProject.startDate}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-xs text-gray-400 mb-1">End Date</div>
              <div className="text-lg font-semibold text-gray-900">{selectedProject.endDate}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-xs text-gray-400 mb-1">Team Size</div>
              <div className="text-lg font-semibold text-gray-900">{selectedProject.members.length} members</div>
            </div>
          </div>

          {/* Members */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Team Members</h3>
              <button className="text-sm text-[#1E3A8A] font-medium hover:underline flex items-center gap-1">
                <Plus className="w-4 h-4" /> Add Member
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {selectedProject.members.map(m => (
                <div key={m.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {m.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-800">{m.name}</div>
                    <div className="text-xs text-gray-400">{m.email}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${roleColors[m.role]}`}>
                    {m.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 flex gap-3">
            <button
              onClick={() => { setActiveProjectId(selectedProject.id); setCurrentPage('dashboard'); }}
              className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors flex items-center gap-2"
            >
              <ArrowUpRight className="w-4 h-4" /> Switch to This Project
            </button>
            <button
              onClick={() => setSelectedProject(null)}
              className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
            >
              Back to List
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Projects</h2>
          <p className="text-sm text-gray-500 mt-0.5">{projects.length} projects total</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="px-4 py-2.5 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors flex items-center gap-2 shadow-md shadow-blue-900/10"
        >
          <Plus className="w-4 h-4" /> Create Project
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center bg-white border border-gray-200 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#1E3A8A]/20">
          <Search className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="text"
            value={filter}
            onChange={e => setFilter(e.target.value)}
            placeholder="Search projects..."
            className="bg-transparent text-sm outline-none w-full"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'active', 'planning', 'on-hold', 'completed'].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 text-xs font-medium rounded-lg capitalize transition-colors ${
                statusFilter === s ? 'bg-[#1E3A8A] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProjects.map(p => (
          <div
            key={p.id}
            onClick={() => setSelectedProject(p)}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-[#1E3A8A]/20 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] rounded-lg flex items-center justify-center">
                <FolderKanban className="w-5 h-5 text-white" />
              </div>
              <button onClick={e => e.stopPropagation()} className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-[#1E3A8A] transition-colors">{p.name}</h3>
            <p className="text-sm text-gray-500 line-clamp-2 mb-4">{p.description}</p>
            <div className="flex items-center gap-2 mb-3">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${statusColors[p.status]}`}>{p.status}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${impactColors[p.impact]}`}>{p.impact}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-xs text-gray-500">{p.members.length}</span>
              </div>
              <div className="flex items-center gap-2 flex-1 ml-4">
                <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full bg-[#1E3A8A]" style={{ width: `${p.progress}%` }} />
                </div>
                <span className="text-xs text-gray-500 font-medium">{p.progress}%</span>
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
              <Calendar className="w-3 h-3" />
              <span>{p.startDate} — {p.endDate}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowCreate(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900">Create New Project</h3>
              <button onClick={() => setShowCreate(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project Name</label>
                <input
                  type="text"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] outline-none"
                  placeholder="Enter project name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] outline-none resize-none"
                  rows={3}
                  placeholder="Describe the project objectives"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input type="date" value={newStart} onChange={e => setNewStart(e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#1E3A8A]/20 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input type="date" value={newEnd} onChange={e => setNewEnd(e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#1E3A8A]/20 outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select value={newStatus} onChange={e => setNewStatus(e.target.value as Project['status'])} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#1E3A8A]/20 outline-none">
                    <option value="planning">Planning</option>
                    <option value="active">Active</option>
                    <option value="on-hold">On Hold</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Impact</label>
                  <select value={newImpact} onChange={e => setNewImpact(e.target.value as Project['impact'])} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#1E3A8A]/20 outline-none">
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 py-2.5 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors">
                  Create Project
                </button>
                <button type="button" onClick={() => setShowCreate(false)} className="px-6 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
