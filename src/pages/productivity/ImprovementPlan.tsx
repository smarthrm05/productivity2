import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { Plus, X, CheckCircle2, Clock, AlertTriangle, Circle } from 'lucide-react';

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  'not-started': { color: 'bg-gray-100 text-gray-600', icon: Circle },
  'in-progress': { color: 'bg-blue-100 text-blue-700', icon: Clock },
  completed: { color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  overdue: { color: 'bg-red-100 text-red-700', icon: AlertTriangle },
};

interface PDCATask {
  id: string;
  stage: 'plan' | 'do' | 'check' | 'act';
  text: string;
  done: boolean;
}

const defaultPDCA: PDCATask[] = [
  { id: 'pd1', stage: 'plan', text: 'Define problem scope and metrics', done: true },
  { id: 'pd2', stage: 'plan', text: 'Set target: reduce defects by 50%', done: true },
  { id: 'pd3', stage: 'plan', text: 'Identify root causes via 5 Whys', done: true },
  { id: 'pd4', stage: 'do', text: 'Install parameter monitoring sensors', done: true },
  { id: 'pd5', stage: 'do', text: 'Train operators on new procedures', done: false },
  { id: 'pd6', stage: 'do', text: 'Implement poka-yoke fixtures', done: false },
  { id: 'pd7', stage: 'check', text: 'Measure defect rate after 2 weeks', done: false },
  { id: 'pd8', stage: 'check', text: 'Compare with baseline metrics', done: false },
  { id: 'pd9', stage: 'act', text: 'Standardize successful changes', done: false },
  { id: 'pd10', stage: 'act', text: 'Document lessons learned', done: false },
];

const stageColors = {
  plan: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', header: 'bg-blue-100' },
  do: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', header: 'bg-green-100' },
  check: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', header: 'bg-amber-100' },
  act: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', header: 'bg-purple-100' },
};

const ImprovementPlan: React.FC = () => {
  const { improvementTasks, addImprovementTask, activeProject } = useAppContext();
  const [tab, setTab] = useState<'plan' | 'pdca'>('plan');
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState({ task: '', pic: '', deadline: '', status: 'not-started' as const });
  const [pdcaTasks, setPdcaTasks] = useState<PDCATask[]>(defaultPDCA);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.task.trim()) return;
    addImprovementTask(newTask);
    setNewTask({ task: '', pic: '', deadline: '', status: 'not-started' });
    setShowAdd(false);
  };

  const togglePDCA = (id: string) => {
    setPdcaTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Improvement & PDCA</h3>
          <p className="text-sm text-gray-500">Project: {activeProject?.name}</p>
        </div>
      </div>

      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        <button onClick={() => setTab('plan')} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === 'plan' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-600'}`}>Improvement Plan</button>
        <button onClick={() => setTab('pdca')} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === 'pdca' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-600'}`}>PDCA Cycle</button>
      </div>

      {tab === 'plan' ? (
        <>
          <div className="flex justify-end">
            <button onClick={() => setShowAdd(true)} className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Task
            </button>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Task</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">PIC</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Deadline</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody>
                {improvementTasks.map(t => {
                  const cfg = statusConfig[t.status];
                  const Icon = cfg.icon;
                  return (
                    <tr key={t.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-800 font-medium">{t.task}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{t.pic}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{t.deadline}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium capitalize ${cfg.color}`}>
                          <Icon className="w-3 h-3" />{t.status.replace('-', ' ')}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {showAdd && (
            <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
              <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900">Add Improvement Task</h3>
                  <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleAdd} className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Task</label>
                    <input type="text" value={newTask.task} onChange={e => setNewTask({ ...newTask, task: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#1E3A8A]/20" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">PIC</label>
                      <input type="text" value={newTask.pic} onChange={e => setNewTask({ ...newTask, pic: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
                      <input type="date" value={newTask.deadline} onChange={e => setNewTask({ ...newTask, deadline: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none" />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="submit" className="flex-1 py-2.5 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors">Add Task</button>
                    <button type="button" onClick={() => setShowAdd(false)} className="px-6 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(['plan', 'do', 'check', 'act'] as const).map(stage => {
            const tasks = pdcaTasks.filter(t => t.stage === stage);
            const done = tasks.filter(t => t.done).length;
            const sc = stageColors[stage];
            return (
              <div key={stage} className={`rounded-xl border ${sc.border} overflow-hidden`}>
                <div className={`${sc.header} px-4 py-3 flex items-center justify-between`}>
                  <h4 className={`font-semibold capitalize ${sc.text}`}>{stage}</h4>
                  <span className={`text-xs font-medium ${sc.text}`}>{done}/{tasks.length}</span>
                </div>
                <div className={`${sc.bg} p-3 space-y-2`}>
                  {tasks.map(t => (
                    <label key={t.id} className="flex items-center gap-3 bg-white rounded-lg px-3 py-2.5 cursor-pointer hover:shadow-sm transition-shadow">
                      <input
                        type="checkbox"
                        checked={t.done}
                        onChange={() => togglePDCA(t.id)}
                        className="w-4 h-4 rounded border-gray-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                      />
                      <span className={`text-sm ${t.done ? 'line-through text-gray-400' : 'text-gray-700'}`}>{t.text}</span>
                    </label>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ImprovementPlan;
