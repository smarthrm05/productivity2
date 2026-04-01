import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { Plus, X, ChevronRight } from 'lucide-react';

interface WhyEntry {
  id: string;
  level: number;
  question: string;
  answer: string;
}

interface FishboneCause {
  id: string;
  category: string;
  text: string;
}

const categories = ['Man', 'Machine', 'Method', 'Material', 'Environment', 'Measurement'];

const RootCauseAnalysis: React.FC = () => {
  const { activeProject } = useAppContext();
  const [tab, setTab] = useState<'5whys' | 'fishbone'>('5whys');
  const [problemStatement, setProblemStatement] = useState('High defect rate on Assembly Line A causing 1.2% rejection');

  // 5 Whys
  const [whys, setWhys] = useState<WhyEntry[]>([
    { id: 'w1', level: 1, question: 'Why is the defect rate high?', answer: 'Welding joints are inconsistent' },
    { id: 'w2', level: 2, question: 'Why are welding joints inconsistent?', answer: 'Welding parameters drift during long runs' },
    { id: 'w3', level: 3, question: 'Why do parameters drift?', answer: 'No automated monitoring system in place' },
    { id: 'w4', level: 4, question: 'Why is there no monitoring?', answer: 'Budget was not allocated for sensors' },
    { id: 'w5', level: 5, question: 'Why was budget not allocated?', answer: 'ROI analysis was not presented to management' },
  ]);

  const addWhy = () => {
    setWhys([...whys, { id: 'w' + Date.now(), level: whys.length + 1, question: '', answer: '' }]);
  };

  const updateWhy = (id: string, field: 'question' | 'answer', value: string) => {
    setWhys(whys.map(w => w.id === id ? { ...w, [field]: value } : w));
  };

  const removeWhy = (id: string) => {
    setWhys(whys.filter(w => w.id !== id).map((w, i) => ({ ...w, level: i + 1 })));
  };

  // Fishbone
  const [causes, setCauses] = useState<FishboneCause[]>([
    { id: 'f1', category: 'Man', text: 'Insufficient operator training' },
    { id: 'f2', category: 'Man', text: 'High turnover rate' },
    { id: 'f3', category: 'Machine', text: 'Aging welding equipment' },
    { id: 'f4', category: 'Machine', text: 'No parameter monitoring' },
    { id: 'f5', category: 'Method', text: 'Outdated SOPs' },
    { id: 'f6', category: 'Method', text: 'No statistical process control' },
    { id: 'f7', category: 'Material', text: 'Inconsistent steel quality' },
    { id: 'f8', category: 'Material', text: 'No incoming inspection' },
    { id: 'f9', category: 'Environment', text: 'Temperature fluctuations' },
    { id: 'f10', category: 'Measurement', text: 'Gauge R&R not performed' },
  ]);

  const [newCause, setNewCause] = useState({ category: 'Man', text: '' });

  const addCause = () => {
    if (!newCause.text.trim()) return;
    setCauses([...causes, { id: 'f' + Date.now(), ...newCause }]);
    setNewCause({ ...newCause, text: '' });
  };

  const removeCause = (id: string) => setCauses(causes.filter(c => c.id !== id));

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">Root Cause Analysis</h3>
        <p className="text-sm text-gray-500">Project: {activeProject?.name}</p>
      </div>

      {/* Problem Statement */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4">
        <label className="block text-xs font-semibold text-red-600 uppercase tracking-wider mb-1">Problem Statement</label>
        <input
          type="text"
          value={problemStatement}
          onChange={e => setProblemStatement(e.target.value)}
          className="w-full bg-transparent text-red-800 font-medium text-sm outline-none"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        <button onClick={() => setTab('5whys')} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === '5whys' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-600 hover:text-gray-800'}`}>5 Whys</button>
        <button onClick={() => setTab('fishbone')} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === 'fishbone' ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-600 hover:text-gray-800'}`}>Fishbone Diagram</button>
      </div>

      {tab === '5whys' ? (
        <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
          {whys.map((w, i) => (
            <div key={w.id} className="flex gap-3 items-start">
              <div className="w-8 h-8 bg-[#1E3A8A] rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-1">
                {w.level}
              </div>
              <div className="flex-1 space-y-2">
                <input
                  type="text"
                  value={w.question}
                  onChange={e => updateWhy(w.id, 'question', e.target.value)}
                  placeholder="Why...?"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-800 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                />
                <div className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={w.answer}
                    onChange={e => updateWhy(w.id, 'answer', e.target.value)}
                    placeholder="Because..."
                    className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600 outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                  />
                </div>
              </div>
              <button onClick={() => removeWhy(w.id)} className="text-gray-400 hover:text-red-500 mt-2"><X className="w-4 h-4" /></button>
            </div>
          ))}
          <button onClick={addWhy} className="flex items-center gap-2 text-sm text-[#1E3A8A] font-medium hover:underline">
            <Plus className="w-4 h-4" /> Add Why
          </button>

          {whys.length >= 5 && whys[whys.length - 1].answer && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-1">Root Cause Identified</div>
              <div className="text-sm text-green-800 font-medium">{whys[whys.length - 1].answer}</div>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          {/* Fishbone Visual */}
          <div className="mb-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {categories.map(cat => {
                const catCauses = causes.filter(c => c.category === cat);
                return (
                  <div key={cat} className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs font-bold text-[#1E3A8A] uppercase tracking-wider mb-2 flex items-center justify-between">
                      {cat}
                      <span className="bg-[#1E3A8A] text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px]">{catCauses.length}</span>
                    </div>
                    <div className="space-y-1.5">
                      {catCauses.map(c => (
                        <div key={c.id} className="flex items-center gap-2 bg-white rounded px-2 py-1.5 text-xs text-gray-700 group">
                          <span className="flex-1">{c.text}</span>
                          <button onClick={() => removeCause(c.id)} className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity">
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Central Problem */}
            <div className="flex justify-center mt-4">
              <div className="bg-red-100 border-2 border-red-300 rounded-xl px-6 py-3 text-center">
                <div className="text-xs text-red-500 font-semibold uppercase">Effect</div>
                <div className="text-sm font-bold text-red-800">{problemStatement}</div>
              </div>
            </div>
          </div>

          {/* Add Cause */}
          <div className="flex gap-2 pt-4 border-t border-gray-100">
            <select
              value={newCause.category}
              onChange={e => setNewCause({ ...newCause, category: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <input
              type="text"
              value={newCause.text}
              onChange={e => setNewCause({ ...newCause, text: e.target.value })}
              placeholder="Enter cause..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
              onKeyDown={e => e.key === 'Enter' && addCause()}
            />
            <button onClick={addCause} className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors">
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RootCauseAnalysis;
