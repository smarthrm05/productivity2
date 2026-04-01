import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { ClipboardList, GitBranch, Search as SearchIcon, LayoutGrid, ListChecks } from 'lucide-react';

import GembaWalk from './productivity/GembaWalk';
import ValueStreamMap from './productivity/ValueStreamMap';
import RootCauseAnalysis from './productivity/RootCauseAnalysis';
import KanbanBoard from './productivity/KanbanBoard';
import ImprovementPlan from './productivity/ImprovementPlan';

const tabs = [
  { id: 'gemba', label: 'Gemba Walk', icon: ClipboardList },
  { id: 'vsm', label: 'Value Stream Map', icon: GitBranch },
  { id: 'rca', label: 'Root Cause Analysis', icon: SearchIcon },
  { id: 'kanban', label: 'Kanban Board', icon: LayoutGrid },
  { id: 'improvement', label: 'Improvement & PDCA', icon: ListChecks },
];

const Productivity: React.FC = () => {
  const { productivityTab, setProductivityTab } = useAppContext();

  const renderContent = () => {
    switch (productivityTab) {
      case 'gemba': return <GembaWalk />;
      case 'vsm': return <ValueStreamMap />;
      case 'rca': return <RootCauseAnalysis />;
      case 'kanban': return <KanbanBoard />;
      case 'improvement': return <ImprovementPlan />;
      default: return <GembaWalk />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Productivity</h2>
        <p className="text-sm text-gray-500 mt-0.5">Lean manufacturing tools and continuous improvement</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 overflow-x-auto pb-1 bg-gray-100 rounded-lg p-1">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = productivityTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setProductivityTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                isActive ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {renderContent()}
    </div>
  );
};

export default Productivity;
