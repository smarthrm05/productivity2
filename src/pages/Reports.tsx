import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import {
  FileText, ChevronRight, ChevronLeft, Check, Download,
  BarChart3, PieChart, TrendingUp, Table, GripVertical, X, Loader2
} from 'lucide-react';

const productivityModules = [
  { id: 'gemba', label: 'Gemba Walk' },
  { id: 'vsm', label: 'Value Stream Mapping' },
  { id: 'rca', label: 'Root Cause Analysis' },
  { id: 'fishbone', label: 'Fishbone Diagram' },
  { id: 'improvement', label: 'Improvement Plan' },
  { id: 'kanban', label: 'Kanban Board' },
  { id: 'pdca', label: 'PDCA Cycle' },
];

const analyticsModules = [
  { id: 'kpi-dash', label: 'KPI Dashboard' },
  { id: 'oee-mon', label: 'OEE Monitoring' },
  { id: 'trend-analytics', label: 'Trend Analytics' },
  { id: 'waste-analysis', label: 'Waste Analysis' },
  { id: 'rc-heatmap', label: 'Root Cause Heatmap' },
];

const chartTypes = [
  { id: 'bar', label: 'Bar Chart', icon: BarChart3 },
  { id: 'line', label: 'Line Chart', icon: TrendingUp },
  { id: 'pie', label: 'Pie Chart', icon: PieChart },
  { id: 'table', label: 'Table', icon: Table },
];

const timePeriods = ['Last 7 Days', 'Last 30 Days', 'Last Quarter', 'Last Year', 'Custom Range'];
const kpiOptions = ['Productivity Rate', 'Defect Rate', 'Lead Time', 'OEE Score', 'Cost of Waste', 'First Pass Yield'];

const Reports: React.FC = () => {
  const { projects, activeProjectId, activeProject } = useAppContext();
  const [step, setStep] = useState(1);
  const [selectedProjectId, setSelectedProjectId] = useState(activeProjectId);
  const [selectedModules, setSelectedModules] = useState<string[]>(['gemba', 'kpi-dash', 'oee-mon']);
  const [chartType, setChartType] = useState('bar');
  const [timePeriod, setTimePeriod] = useState('Last 30 Days');
  const [selectedKPIs, setSelectedKPIs] = useState<string[]>(['Productivity Rate', 'OEE Score']);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const slides = selectedModules.map((m, i) => {
    const allModules = [...productivityModules, ...analyticsModules];
    const mod = allModules.find(mod => mod.id === m);
    return { id: m, title: mod?.label || m, order: i + 1 };
  });

  const [slideOrder, setSlideOrder] = useState<typeof slides>(slides);

  const toggleModule = (id: string) => {
    setSelectedModules(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const toggleKPI = (kpi: string) => {
    setSelectedKPIs(prev =>
      prev.includes(kpi) ? prev.filter(k => k !== kpi) : [...prev, kpi]
    );
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 2000);
  };

  const removeSlide = (id: string) => {
    setSelectedModules(prev => prev.filter(m => m !== id));
  };

  const steps = [
    { num: 1, label: 'Select Project' },
    { num: 2, label: 'Select Modules' },
    { num: 3, label: 'Configure' },
    { num: 4, label: 'Preview Slides' },
    { num: 5, label: 'Generate' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Report Builder</h2>
        <p className="text-sm text-gray-500 mt-0.5">Generate comprehensive project reports</p>
      </div>

      {/* Step Indicator */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          {steps.map((s, i) => (
            <React.Fragment key={s.num}>
              <button
                onClick={() => s.num <= step && setStep(s.num)}
                className={`flex items-center gap-2 ${s.num <= step ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  step === s.num ? 'bg-[#1E3A8A] text-white' :
                  step > s.num ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${
                  step === s.num ? 'text-[#1E3A8A]' : step > s.num ? 'text-green-600' : 'text-gray-400'
                }`}>{s.label}</span>
              </button>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 ${step > s.num ? 'bg-green-500' : 'bg-gray-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {/* Step 1: Select Project */}
        {step === 1 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Project</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {projects.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProjectId(p.id)}
                  className={`text-left p-4 rounded-lg border-2 transition-all ${
                    selectedProjectId === p.id
                      ? 'border-[#1E3A8A] bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-sm font-semibold text-gray-800">{p.name}</div>
                  <div className="text-xs text-gray-500 mt-1 capitalize">{p.status} &middot; {p.progress}% complete</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Modules */}
        {step === 2 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Modules to Include</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1E3A8A]" /> Productivity
                </h4>
                <div className="space-y-2">
                  {productivityModules.map(m => (
                    <label key={m.id} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedModules.includes(m.id) ? 'border-[#1E3A8A] bg-blue-50' : 'border-gray-200 hover:bg-gray-50'
                    }`}>
                      <input
                        type="checkbox"
                        checked={selectedModules.includes(m.id)}
                        onChange={() => toggleModule(m.id)}
                        className="w-4 h-4 rounded border-gray-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                      />
                      <span className="text-sm text-gray-700">{m.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" /> Analytics
                </h4>
                <div className="space-y-2">
                  {analyticsModules.map(m => (
                    <label key={m.id} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedModules.includes(m.id) ? 'border-[#1E3A8A] bg-blue-50' : 'border-gray-200 hover:bg-gray-50'
                    }`}>
                      <input
                        type="checkbox"
                        checked={selectedModules.includes(m.id)}
                        onChange={() => toggleModule(m.id)}
                        className="w-4 h-4 rounded border-gray-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                      />
                      <span className="text-sm text-gray-700">{m.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 text-sm text-gray-500">{selectedModules.length} modules selected</div>
          </div>
        )}

        {/* Step 3: Configure */}
        {step === 3 && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Configure Report</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Chart Type</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {chartTypes.map(ct => {
                  const Icon = ct.icon;
                  return (
                    <button
                      key={ct.id}
                      onClick={() => setChartType(ct.id)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                        chartType === ct.id ? 'border-[#1E3A8A] bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Icon className={`w-6 h-6 ${chartType === ct.id ? 'text-[#1E3A8A]' : 'text-gray-400'}`} />
                      <span className="text-sm font-medium text-gray-700">{ct.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
              <div className="flex flex-wrap gap-2">
                {timePeriods.map(tp => (
                  <button
                    key={tp}
                    onClick={() => setTimePeriod(tp)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      timePeriod === tp ? 'bg-[#1E3A8A] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {tp}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">KPI Selection</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {kpiOptions.map(kpi => (
                  <label key={kpi} className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedKPIs.includes(kpi) ? 'border-[#1E3A8A] bg-blue-50' : 'border-gray-200 hover:bg-gray-50'
                  }`}>
                    <input
                      type="checkbox"
                      checked={selectedKPIs.includes(kpi)}
                      onChange={() => toggleKPI(kpi)}
                      className="w-4 h-4 rounded border-gray-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                    />
                    <span className="text-sm text-gray-700">{kpi}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Preview Slides */}
        {step === 4 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Slide Preview</h3>
            <p className="text-sm text-gray-500 mb-4">Drag to reorder or remove slides from the report.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {selectedModules.map((m, i) => {
                const allModules = [...productivityModules, ...analyticsModules];
                const mod = allModules.find(mod => mod.id === m);
                return (
                  <div key={m} className="relative bg-gray-50 border border-gray-200 rounded-lg p-4 group hover:shadow-md transition-all">
                    <button
                      onClick={() => removeSlide(m)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    <div className="flex items-center gap-2 mb-3">
                      <GripVertical className="w-4 h-4 text-gray-300" />
                      <span className="text-xs text-gray-400 font-medium">Slide {i + 1}</span>
                    </div>
                    <div className="bg-white rounded border border-gray-100 p-3 aspect-[16/10] flex items-center justify-center">
                      <div className="text-center">
                        <FileText className="w-8 h-8 text-[#1E3A8A] mx-auto mb-2 opacity-40" />
                        <div className="text-xs font-medium text-gray-700">{mod?.label}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {selectedModules.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <FileText className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p className="text-sm">No slides selected. Go back to add modules.</p>
              </div>
            )}
          </div>
        )}

        {/* Step 5: Generate */}
        {step === 5 && (
          <div className="text-center py-8">
            {!generated ? (
              <>
                <FileText className="w-16 h-16 text-[#1E3A8A] mx-auto mb-4 opacity-60" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Generate Report</h3>
                <p className="text-sm text-gray-500 mb-2">
                  Project: <span className="font-medium text-gray-700">{projects.find(p => p.id === selectedProjectId)?.name}</span>
                </p>
                <p className="text-sm text-gray-500 mb-1">{selectedModules.length} modules &middot; {chartType} charts &middot; {timePeriod}</p>
                <p className="text-sm text-gray-500 mb-6">KPIs: {selectedKPIs.join(', ')}</p>
                <button
                  onClick={handleGenerate}
                  disabled={generating}
                  className="px-8 py-3 bg-[#1E3A8A] text-white font-semibold rounded-lg hover:bg-[#1E40AF] transition-colors disabled:opacity-60 flex items-center gap-2 mx-auto"
                >
                  {generating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <FileText className="w-5 h-5" />
                      Generate PPT Report
                    </>
                  )}
                </button>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Report Generated Successfully!</h3>
                <p className="text-sm text-gray-500 mb-6">Your report is ready for download.</p>
                <div className="flex gap-3 justify-center">
                  <button className="px-6 py-2.5 bg-[#1E3A8A] text-white font-medium rounded-lg hover:bg-[#1E40AF] transition-colors flex items-center gap-2">
                    <Download className="w-4 h-4" /> Download PPT
                  </button>
                  <button
                    onClick={() => { setGenerated(false); setStep(1); }}
                    className="px-6 py-2.5 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Create New Report
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step === 1}
          className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-40 flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>
        {step < 5 && (
          <button
            onClick={() => setStep(Math.min(5, step + 1))}
            className="px-4 py-2 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#1E40AF] transition-colors flex items-center gap-2"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Reports;
