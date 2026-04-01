import React, { useState } from 'react';
import { useAppContext, KanbanTask } from '@/contexts/AppContext';
import { Plus, X, GripVertical, User, Flag } from 'lucide-react';

const columns: { id: KanbanTask['column']; label: string; color: string }[] = [
  { id: 'todo', label: 'To Do', color: 'border-gray-300 bg-gray-50' },
  { id: 'inprogress', label: 'In Progress', color: 'border-blue-300 bg-blue-50' },
  { id: 'review', label: 'Review', color: 'border-amber-300 bg-amber-50' },
  { id: 'done', label: 'Done', color: 'border-green-300 bg-green-50' },
];

const priorityColors: Record<string, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-amber-100 text-amber-700',
  low: 'bg-green-100 text-green-700',
};

const KanbanBoard: React.FC = () => {
  const { kanbanTasks, moveKanbanTask, setKanbanTasks, activeProject } = useAppContext();
  const [dragTaskId, setDragTaskId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', assignee: '', priority: 'medium' as KanbanTask['priority'] });

  const handleDragStart = (taskId: string) => setDragTaskId(taskId);
  const handleDragOver = (e: React.DragEvent) => e.preventDefault();
  const handleDrop = (column: KanbanTask['column']) => {
    if (dragTaskId) {
      moveKanbanTask(dragTaskId, column);
      setDragTaskId(null);
    }
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    setKanbanTasks(prev => [...prev, {
      id: 'k' + Date.now(),
      ...newTask,
      column: 'todo',
    }]);
    setNewTask({ title: '', description: '', assignee: '', priority: 'medium' });
    setShowAdd(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Kanban Board</h3>
          <p className="text-sm text-gray-500">Project: {activeProject?.name}</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map(col => {
          const tasks = kanbanTasks.filter(t => t.column === col.id);
          return (
            <div
              key={col.id}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(col.id)}
              className={`rounded-xl border-2 border-dashed p-3 min-h-[300px] ${col.color} transition-colors`}
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-gray-700">{col.label}</h4>
                  <span className="bg-white text-gray-500 text-xs font-medium px-1.5 py-0.5 rounded-full">{tasks.length}</span>
                </div>
              </div>
              <div className="space-y-2">
                {tasks.map(task => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={() => handleDragStart(task.id)}
                    className={`bg-white rounded-lg border border-gray-200 p-3 cursor-move hover:shadow-md transition-all ${
                      dragTaskId === task.id ? 'opacity-50 scale-95' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <GripVertical className="w-4 h-4 text-gray-300 flex-shrink-0 mt-0.5" />
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${priorityColors[task.priority]}`}>
                        {task.priority}
                      </span>
                    </div>
                    <h5 className="text-sm font-medium text-gray-800 mb-1">{task.title}</h5>
                    <p className="text-xs text-gray-500 mb-2 line-clamp-2">{task.description}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <User className="w-3 h-3" />
                      <span>{task.assignee}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Task Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900">Add Task</h3>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={addTask} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input type="text" value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#1E3A8A]/20" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })} rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
                  <input type="text" value={newTask.assignee} onChange={e => setNewTask({ ...newTask, assignee: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#1E3A8A]/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select value={newTask.priority} onChange={e => setNewTask({ ...newTask, priority: e.target.value as KanbanTask['priority'] })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none">
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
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
    </div>
  );
};

export default KanbanBoard;
