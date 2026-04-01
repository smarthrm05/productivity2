import React, { useState } from 'react';

import { useAppContext } from '@/contexts/AppContext';
import { Plus, X, GripVertical, ArrowRight, Triangle, Edit2, Trash2 } from 'lucide-react';

interface VSMElement {
  id: string;
  type: 'supplier' | 'process' | 'inventory' | 'customer';
  name: string;
  x: number;
  data: Record<string, string>;
}

const defaultElements: VSMElement[] = [
  { id: 'v1', type: 'supplier', name: 'Steel Supplier Co.', x: 0, data: { supply: 'Weekly delivery', material: 'Steel sheets' } },
  { id: 'v2', type: 'process', name: 'Cutting', x: 1, data: { cycleTime: '45s', leadTime: '2h', uptime: '92%', defectRate: '0.5%', operator: 'Op-A', shift: 'Day', valueAdded: '35s' } },
  { id: 'v3', type: 'inventory', name: 'WIP Buffer', x: 2, data: { waitTime: '1.5 days', quantity: '200 units' } },
  { id: 'v4', type: 'process', name: 'Welding', x: 3, data: { cycleTime: '120s', leadTime: '4h', uptime: '88%', defectRate: '1.2%', operator: 'Op-B', shift: 'Day', valueAdded: '95s' } },
  { id: 'v5', type: 'inventory', name: 'Queue', x: 4, data: { waitTime: '0.5 days', quantity: '80 units' } },
  { id: 'v6', type: 'process', name: 'Assembly', x: 5, data: { cycleTime: '180s', leadTime: '6h', uptime: '95%', defectRate: '0.3%', operator: 'Op-C', shift: 'Day', valueAdded: '150s' } },
  { id: 'v7', type: 'process', name: 'Inspection', x: 6, data: { cycleTime: '60s', leadTime: '1h', uptime: '99%', defectRate: '0.1%', operator: 'Op-D', shift: 'Day', valueAdded: '45s' } },
  { id: 'v8', type: 'customer', name: 'Distribution Center', x: 7, data: { demand: '500 units/week', delivery: 'Daily shipment' } },
];

const ValueStreamMap: React.FC = () => {
  const { activeProject } = useAppContext();
  const [elements, setElements] = useState<VSMElement[]>(defaultElements);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [showAddMenu, setShowAddMenu] = useState(false);

  const processes = elements.filter(e => e.type === 'process');
  const totalVA = processes.reduce((s, p) => s + parseInt(p.data.valueAdded || '0'), 0);
  const totalNVA = processes.reduce((s, p) => s + parseInt(p.data.cycleTime || '0') - parseInt(p.data.valueAdded || '0'), 0);
  const totalLeadTime = totalVA + totalNVA;

  const handleDragStart = (id: string) => setDragId(id);
  const handleDragOver = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!dragId || dragId === targetId) return;
  };
  const handleDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) return;
    const newElements = [...elements];
    const dragIdx = newElements.findIndex(e => e.id === dragId);
    const targetIdx = newElements.findIndex(e => e.id === targetId);
    const [removed] = newElements.splice(dragIdx, 1);
    newElements.splice(targetIdx, 0, removed);
    newElements.forEach((el, i) => el.x = i);
    setElements(newElements);
    setDragId(null);
  };

  const addElement = (type: VSMElement['type']) => {
    const newEl: VSMElement = {
      id: 'v' + Date.now(),
      type,
      name: type === 'process' ? 'New Process' : type === 'inventory' ? 'Buffer' : type === 'supplier' ? 'New Supplier' : 'New Customer',
      x: elements.length,
      data: type === 'process' ? { cycleTime: '0s', leadTime: '0h', uptime: '0%', defectRate: '0%', operator: '-', shift: '-', valueAdded: '0s' } :
            type === 'inventory' ? { waitTime: '0 days', quantity: '0 units' } :
            type === 'supplier' ? { supply: '-', material: '-' } : { demand: '-', delivery: '-' },
    };
    setElements([...elements, newEl]);
    setShowAddMenu(false);
    setEditingId(newEl.id);
  };

  const removeElement = (id: string) => {
    setElements(elements.filter(e => e.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const updateElement = (id: string, updates: Partial<VSMElement>) => {
    setElements(elements.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const updateElementData = (id: string, key: string, value: string) => {
    setElements(elements.map(e => e.id === id ? { ...e, data: { ...e.data, [key]: value } } : e));
  };

  const typeColors = {
    supplier: 'bg-emerald-50 border-emerald-300 text-emerald-800',
    process: 'bg-blue-50 border-blue-300 text-blue-800',
    inventory: 'bg-amber-50 border-amber-300 text-amber-800',
    customer: 'bg-purple-50 border-purple-300 text-purple-800',
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Value Stream Map</h3>
          <p className="text-sm text-gray-500">Project: {activeProject?.name}</p>
        </div>
        <div className="relative">
          <button onClick={() => setShowAddMenu(!showAddMenu)} className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Element
          </button>
          {showAddMenu && (
            <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-20 w-44">
              {(['supplier', 'process', 'inventory', 'customer'] as const).map(t => (
                <button key={t} onClick={() => addElement(t)} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 capitalize transition-colors">{t}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Canvas */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 overflow-x-auto">
        <div className="flex items-start gap-2 min-w-max">
          {elements.map((el, i) => (
            <React.Fragment key={el.id}>
              <div
                draggable
                onDragStart={() => handleDragStart(el.id)}
                onDragOver={e => handleDragOver(e, el.id)}
                onDrop={() => handleDrop(el.id)}
                className={`relative border-2 rounded-xl p-4 min-w-[160px] max-w-[200px] cursor-move transition-all hover:shadow-md ${typeColors[el.type]} ${dragId === el.id ? 'opacity-50 scale-95' : ''}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <GripVertical className="w-4 h-4 opacity-40" />
                  <span className="text-[10px] font-semibold uppercase tracking-wider opacity-60">{el.type}</span>
                  <div className="flex gap-1">
                    <button onClick={() => setEditingId(editingId === el.id ? null : el.id)} className="hover:opacity-70"><Edit2 className="w-3.5 h-3.5" /></button>
                    <button onClick={() => removeElement(el.id)} className="hover:opacity-70"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>

                {editingId === el.id ? (
                  <input
                    type="text"
                    value={el.name}
                    onChange={e => updateElement(el.id, { name: e.target.value })}
                    className="w-full text-sm font-semibold bg-white/50 border border-current/20 rounded px-2 py-1 outline-none mb-2"
                    autoFocus
                    onBlur={() => setEditingId(null)}
                    onKeyDown={e => e.key === 'Enter' && setEditingId(null)}
                  />
                ) : (
                  <div className="text-sm font-semibold mb-2">{el.name}</div>
                )}

                {el.type === 'inventory' && (
                  <div className="flex justify-center my-1">
                    <Triangle className="w-8 h-8 fill-current opacity-40" />
                  </div>
                )}

                <div className="space-y-1">
                  {Object.entries(el.data).map(([key, val]) => (
                    <div key={key} className="flex justify-between text-[11px]">
                      <span className="opacity-60 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                      {editingId === el.id ? (
                        <input
                          type="text"
                          value={val}
                          onChange={e => updateElementData(el.id, key, e.target.value)}
                          className="w-16 text-right bg-white/50 border border-current/20 rounded px-1 outline-none text-[11px]"
                        />
                      ) : (
                        <span className="font-medium">{val}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              {i < elements.length - 1 && (
                <div className="flex items-center self-center py-8">
                  <ArrowRight className="w-6 h-6 text-gray-300" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h4 className="font-semibold text-gray-800 mb-4">Timeline Analysis</h4>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-700">{totalVA}s</div>
            <div className="text-xs text-green-600 mt-1">Value Added Time</div>
          </div>
          <div className="bg-red-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-red-700">{totalNVA}s</div>
            <div className="text-xs text-red-600 mt-1">Non-Value Added Time</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#1E3A8A]">{totalLeadTime}s</div>
            <div className="text-xs text-blue-600 mt-1">Total Lead Time</div>
          </div>
        </div>
        <div className="flex h-8 rounded-lg overflow-hidden">
          <div className="bg-green-500 flex items-center justify-center text-white text-xs font-medium" style={{ width: `${totalLeadTime > 0 ? (totalVA / totalLeadTime) * 100 : 50}%` }}>
            VA {totalLeadTime > 0 ? Math.round((totalVA / totalLeadTime) * 100) : 0}%
          </div>
          <div className="bg-red-400 flex items-center justify-center text-white text-xs font-medium" style={{ width: `${totalLeadTime > 0 ? (totalNVA / totalLeadTime) * 100 : 50}%` }}>
            NVA {totalLeadTime > 0 ? Math.round((totalNVA / totalLeadTime) * 100) : 0}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValueStreamMap;
