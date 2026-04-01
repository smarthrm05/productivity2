import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import {
  Activity, Target, Clock, DollarSign, TrendingUp, TrendingDown,
  BarChart3, PieChart as PieChartIcon, Thermometer
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell,
  AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';

const tabs = [
  { id: 'kpi', label: 'KPI Dashboard', icon: Activity },
  { id: 'oee', label: 'OEE Monitoring', icon: Target },
  { id: 'trends', label: 'Trend Analytics', icon: TrendingUp },
  { id: 'waste', label: 'Waste Analysis', icon: DollarSign },
  { id: 'heatmap', label: 'Root Cause Heatmap', icon: Thermometer },
];

const kpiData = [
  { label: 'Productivity Rate', value: '87.3%', change: '+2.4%', up: true, target: '90%', color: 'from-blue-500 to-blue-600', icon: Activity },
  { label: 'Defect Rate', value: '1.2%', change: '-0.3%', up: false, target: '<0.5%', color: 'from-emerald-500 to-emerald-600', icon: Target },
  { label: 'Lead Time', value: '4.2 days', change: '-0.5d', up: false, target: '3.0 days', color: 'from-violet-500 to-violet-600', icon: Clock },
  { label: 'Cost of Waste', value: '$54.4K', change: '-8.2%', up: false, target: '<$40K', color: 'from-amber-500 to-amber-600', icon: DollarSign },
  { label: 'OEE Score', value: '81.2%', change: '+3.1%', up: true, target: '85%', color: 'from-cyan-500 to-cyan-600', icon: BarChart3 },
  { label: 'First Pass Yield', value: '94.8%', change: '+1.2%', up: true, target: '97%', color: 'from-pink-500 to-pink-600', icon: PieChartIcon },
];

const monthlyTrend = [
  { month: 'Oct', productivity: 78, quality: 92, oee: 71, defects: 2.1 },
  { month: 'Nov', productivity: 80, quality: 93, oee: 73, defects: 1.9 },
  { month: 'Dec', productivity: 76, quality: 91, oee: 70, defects: 2.0 },
  { month: 'Jan', productivity: 82, quality: 94, oee: 75, defects: 1.7 },
  { month: 'Feb', productivity: 85, quality: 95, oee: 78, defects: 1.4 },
  { month: 'Mar', productivity: 87, quality: 96, oee: 81, defects: 1.2 },
];

const oeeHistory = [
  { week: 'W1', availability: 90, performance: 85, quality: 94 },
  { week: 'W2', availability: 91, performance: 86, quality: 95 },
  { week: 'W3', availability: 89, performance: 88, quality: 95 },
  { week: 'W4', availability: 92, performance: 88, quality: 96 },
  { week: 'W5', availability: 93, performance: 87, quality: 96 },
  { week: 'W6', availability: 92, performance: 89, quality: 97 },
];

const wasteBreakdown = [
  { type: 'Waiting', cost: 12400, count: 23, color: '#1E3A8A' },
  { type: 'Motion', cost: 8200, count: 15, color: '#3B82F6' },
  { type: 'Transport', cost: 6800, count: 12, color: '#60A5FA' },
  { type: 'Defects', cost: 15600, count: 31, color: '#93C5FD' },
  { type: 'Overproduction', cost: 4300, count: 8, color: '#BFDBFE' },
  { type: 'Inventory', cost: 7100, count: 14, color: '#DBEAFE' },
];

const heatmapData = [
  { category: 'Man', causes: [{ name: 'Training', severity: 8 }, { name: 'Fatigue', severity: 5 }, { name: 'Turnover', severity: 7 }] },
  { category: 'Machine', causes: [{ name: 'Wear', severity: 9 }, { name: 'Calibration', severity: 6 }, { name: 'Downtime', severity: 7 }] },
  { category: 'Method', causes: [{ name: 'SOP gaps', severity: 6 }, { name: 'No SPC', severity: 8 }, { name: 'Setup time', severity: 5 }] },
  { category: 'Material', causes: [{ name: 'Quality var.', severity: 7 }, { name: 'Supply delay', severity: 4 }, { name: 'Storage', severity: 3 }] },
  { category: 'Environment', causes: [{ name: 'Temperature', severity: 5 }, { name: 'Humidity', severity: 3 }, { name: 'Lighting', severity: 2 }] },
  { category: 'Measurement', causes: [{ name: 'Gauge R&R', severity: 6 }, { name: 'Frequency', severity: 4 }, { name: 'Accuracy', severity: 5 }] },
];

const radarData = [
  { subject: 'Availability', A: 92, fullMark: 100 },
  { subject: 'Performance', A: 88, fullMark: 100 },
  { subject: 'Quality', A: 96, fullMark: 100 },
  { subject: 'Utilization', A: 84, fullMark: 100 },
  { subject: 'Throughput', A: 79, fullMark: 100 },
  { subject: 'Yield', A: 95, fullMark: 100 },
];

const Analytics: React.FC = () => {
  const { analyticsTab, setAnalyticsTab, activeProject } = useAppContext();

  const getSeverityColor = (severity: number) => {
    if (severity >= 8) return 'bg-red-500 text-white';
    if (severity >= 6) return 'bg-orange-400 text-white';
    if (severity >= 4) return 'bg-yellow-300 text-yellow-900';
    return 'bg-green-200 text-green-800';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Analytics</h2>
        <p className="text-sm text-gray-500 mt-0.5">Project: {activeProject?.name}</p>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1 bg-gray-100 rounded-lg p-1">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setAnalyticsTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                analyticsTab === tab.id ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* KPI Dashboard */}
      {analyticsTab === 'kpi' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {kpiData.map((kpi, i) => {
              const Icon = kpi.icon;
              const isGoodDown = ['Defect Rate', 'Lead Time', 'Cost of Waste'].includes(kpi.label);
              const isPositive = isGoodDown ? !kpi.up : kpi.up;
              return (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${kpi.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                      isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                    }`}>
                      {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {kpi.change}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{kpi.label}</div>
                  <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs text-gray-400">Target</span>
                    <span className="text-xs font-semibold text-gray-600">{kpi.target}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-800 mb-4">KPI Performance Radar</h3>
            <div className="flex justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#6B7280' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Radar name="Current" dataKey="A" stroke="#1E3A8A" fill="#1E3A8A" fillOpacity={0.2} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* OEE Monitoring */}
      {analyticsTab === 'oee' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
              <div className="text-4xl font-bold text-[#1E3A8A]">81.2%</div>
              <div className="text-sm text-gray-500 mt-1">Overall OEE</div>
              <div className="w-full bg-gray-100 rounded-full h-2 mt-3">
                <div className="h-2 rounded-full bg-[#1E3A8A]" style={{ width: '81.2%' }} />
              </div>
            </div>
            {[
              { label: 'Availability', value: 92, color: '#1E3A8A' },
              { label: 'Performance', value: 88, color: '#3B82F6' },
              { label: 'Quality', value: 96, color: '#60A5FA' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 text-center">
                <div className="text-3xl font-bold" style={{ color: item.color }}>{item.value}%</div>
                <div className="text-sm text-gray-500 mt-1">{item.label}</div>
                <div className="w-full bg-gray-100 rounded-full h-2 mt-3">
                  <div className="h-2 rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-800 mb-4">OEE Trend (Weekly)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={oeeHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" domain={[80, 100]} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
                <Area type="monotone" dataKey="availability" stroke="#1E3A8A" fill="#1E3A8A" fillOpacity={0.1} strokeWidth={2} />
                <Area type="monotone" dataKey="performance" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1} strokeWidth={2} />
                <Area type="monotone" dataKey="quality" stroke="#60A5FA" fill="#60A5FA" fillOpacity={0.1} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-3">
              <span className="flex items-center gap-1.5 text-xs text-gray-600"><span className="w-3 h-3 rounded-sm bg-[#1E3A8A]" />Availability</span>
              <span className="flex items-center gap-1.5 text-xs text-gray-600"><span className="w-3 h-3 rounded-sm bg-[#3B82F6]" />Performance</span>
              <span className="flex items-center gap-1.5 text-xs text-gray-600"><span className="w-3 h-3 rounded-sm bg-[#60A5FA]" />Quality</span>
            </div>
          </div>
        </div>
      )}

      {/* Trend Analytics */}
      {analyticsTab === 'trends' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-800 mb-4">Monthly Performance Trends</h3>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" domain={[60, 100]} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
                <Line type="monotone" dataKey="productivity" stroke="#1E3A8A" strokeWidth={2.5} dot={{ r: 4 }} name="Productivity" />
                <Line type="monotone" dataKey="quality" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4 }} name="Quality" />
                <Line type="monotone" dataKey="oee" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 4 }} name="OEE" />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-3">
              <span className="flex items-center gap-1.5 text-xs text-gray-600"><span className="w-3 h-3 rounded-full bg-[#1E3A8A]" />Productivity</span>
              <span className="flex items-center gap-1.5 text-xs text-gray-600"><span className="w-3 h-3 rounded-full bg-[#10B981]" />Quality</span>
              <span className="flex items-center gap-1.5 text-xs text-gray-600"><span className="w-3 h-3 rounded-full bg-[#F59E0B]" />OEE</span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-800 mb-4">Defect Rate Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" domain={[0, 3]} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
                <Area type="monotone" dataKey="defects" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={2} name="Defect Rate %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Waste Analysis */}
      {analyticsTab === 'waste' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-800 mb-4">Waste Cost Breakdown</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={wasteBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="type" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                  <YAxis tick={{ fontSize: 11 }} stroke="#9CA3AF" tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                  <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, 'Cost']} contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
                  <Bar dataKey="cost" fill="#1E3A8A" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-800 mb-4">Waste Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={wasteBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="cost" strokeWidth={0} label={({ type, percent }) => `${type} ${(percent * 100).toFixed(0)}%`}>
                    {wasteBreakdown.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, 'Cost']} />
                </PieChart>
              </ResponsiveContainer>
              <div className="text-center mt-2">
                <div className="text-2xl font-bold text-gray-900">${(wasteBreakdown.reduce((s, w) => s + w.cost, 0) / 1000).toFixed(1)}K</div>
                <div className="text-xs text-gray-400">Total Waste Cost</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-800 mb-4">Waste Incidents by Category</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {wasteBreakdown.map((w, i) => (
                <div key={i} className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-gray-900">{w.count}</div>
                  <div className="text-xs text-gray-500 mt-1">{w.type}</div>
                  <div className="text-xs text-gray-400 mt-0.5">${(w.cost / 1000).toFixed(1)}K cost</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Root Cause Heatmap */}
      {analyticsTab === 'heatmap' && (
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-2">Root Cause Severity Heatmap</h3>
          <p className="text-sm text-gray-500 mb-6">Severity scale: 1 (low) to 10 (critical)</p>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-32">Category</th>
                  {['Cause 1', 'Cause 2', 'Cause 3'].map((h, i) => (
                    <th key={i} className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                  <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Avg</th>
                </tr>
              </thead>
              <tbody>
                {heatmapData.map((row, i) => {
                  const avg = (row.causes.reduce((s, c) => s + c.severity, 0) / row.causes.length).toFixed(1);
                  return (
                    <tr key={i} className="border-t border-gray-100">
                      <td className="px-4 py-3 text-sm font-semibold text-gray-700">{row.category}</td>
                      {row.causes.map((cause, j) => (
                        <td key={j} className="px-4 py-3 text-center">
                          <div className={`inline-flex flex-col items-center px-4 py-2 rounded-lg ${getSeverityColor(cause.severity)}`}>
                            <span className="text-lg font-bold">{cause.severity}</span>
                            <span className="text-[10px] opacity-80">{cause.name}</span>
                          </div>
                        </td>
                      ))}
                      <td className="px-4 py-3 text-center">
                        <span className="text-sm font-bold text-gray-700">{avg}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center gap-4 mt-6 pt-4 border-t border-gray-100 justify-center">
            <span className="text-xs text-gray-500">Severity:</span>
            <div className="flex gap-2">
              {[
                { label: 'Low (1-3)', cls: 'bg-green-200 text-green-800' },
                { label: 'Medium (4-5)', cls: 'bg-yellow-300 text-yellow-900' },
                { label: 'High (6-7)', cls: 'bg-orange-400 text-white' },
                { label: 'Critical (8-10)', cls: 'bg-red-500 text-white' },
              ].map((l, i) => (
                <span key={i} className={`px-2 py-1 rounded text-[10px] font-medium ${l.cls}`}>{l.label}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;
