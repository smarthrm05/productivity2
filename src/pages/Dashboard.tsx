import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import {
  TrendingUp, TrendingDown, AlertTriangle, Activity,
  Clock, DollarSign, Target, Zap, CheckCircle2, ArrowUpRight
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';

const DASHBOARD_IMG = 'https://d64gsuwffb70l.cloudfront.net/69cc526c026211c478396406_1774999804961_5b13ded1.jpg';


const trendData = [
  { month: 'Oct', productivity: 78, quality: 92, oee: 71 },
  { month: 'Nov', productivity: 80, quality: 93, oee: 73 },
  { month: 'Dec', productivity: 76, quality: 91, oee: 70 },
  { month: 'Jan', productivity: 82, quality: 94, oee: 75 },
  { month: 'Feb', productivity: 85, quality: 95, oee: 78 },
  { month: 'Mar', productivity: 87, quality: 96, oee: 81 },
];

const oeeData = [
  { name: 'Availability', value: 92, color: '#1E3A8A' },
  { name: 'Performance', value: 88, color: '#3B82F6' },
  { name: 'Quality', value: 96, color: '#60A5FA' },
];

const wasteData = [
  { type: 'Waiting', cost: 12400 },
  { type: 'Motion', cost: 8200 },
  { type: 'Transport', cost: 6800 },
  { type: 'Defects', cost: 15600 },
  { type: 'Overproduction', cost: 4300 },
  { type: 'Inventory', cost: 7100 },
];

const Dashboard: React.FC = () => {
  const { userName, activeProject } = useAppContext();

  const kpis = [
    { label: 'Productivity Rate', value: '87.3%', change: '+2.4%', up: true, icon: Activity, color: 'from-blue-500 to-blue-600' },
    { label: 'Defect Rate', value: '1.2%', change: '-0.3%', up: false, icon: Target, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Lead Time', value: '4.2 days', change: '-0.5d', up: false, icon: Clock, color: 'from-violet-500 to-violet-600' },
    { label: 'Cost of Waste', value: '$54.4K', change: '-8.2%', up: false, icon: DollarSign, color: 'from-amber-500 to-amber-600' },
  ];

  const alerts = [
    { text: 'OEE dropped below 80% on Line B', severity: 'warning', time: '2h ago' },
    { text: 'Defect rate spike detected at Station 7', severity: 'critical', time: '4h ago' },
    { text: 'Scheduled maintenance for CNC-04 tomorrow', severity: 'info', time: '6h ago' },
  ];

  const improvements = [
    { title: 'Poka-yoke fixture installation', status: 'completed', progress: 100 },
    { title: 'Workstation 5S implementation', status: 'in-progress', progress: 65 },
    { title: 'Tool wear monitoring system', status: 'in-progress', progress: 40 },
    { title: 'Buffer inventory optimization', status: 'planned', progress: 10 },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-[#1E40AF] to-[#3B82F6] rounded-2xl p-6 lg:p-8 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20 hidden lg:block">
          <img src={DASHBOARD_IMG} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10">
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">Welcome back, {userName}</h1>
          <p className="text-blue-200 text-sm lg:text-base max-w-xl">
            You're working on <span className="text-white font-semibold">{activeProject?.name}</span>. 
            Here's your project performance overview for today.
          </p>
          <div className="flex gap-4 mt-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
              <div className="text-xs text-blue-200">Project Progress</div>
              <div className="text-lg font-bold">{activeProject?.progress}%</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
              <div className="text-xs text-blue-200">Team Members</div>
              <div className="text-lg font-bold">{activeProject?.members.length}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
              <div className="text-xs text-blue-200">OEE Score</div>
              <div className="text-lg font-bold">81.2%</div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${kpi.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                  (kpi.label === 'Defect Rate' || kpi.label === 'Lead Time' || kpi.label === 'Cost of Waste')
                    ? (kpi.up ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600')
                    : (kpi.up ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600')
                }`}>
                  {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {kpi.change}
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
              <div className="text-sm text-gray-500 mt-0.5">{kpi.label}</div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Trend Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Performance Trends</h3>
            <div className="flex gap-4 text-xs">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#1E3A8A]" /> Productivity</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" /> Quality</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#60A5FA]" /> OEE</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" domain={[60, 100]} />
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Line type="monotone" dataKey="productivity" stroke="#1E3A8A" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="quality" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="oee" stroke="#60A5FA" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* OEE Breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">OEE Breakdown</h3>
          <div className="flex justify-center">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie
                  data={oeeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {oeeData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center -mt-2 mb-4">
            <div className="text-3xl font-bold text-gray-900">81.2%</div>
            <div className="text-xs text-gray-400">Overall OEE</div>
          </div>
          <div className="space-y-2">
            {oeeData.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-gray-800">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Waste Analysis */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Waste Cost Analysis</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={wasteData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11 }} stroke="#9CA3AF" tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
              <YAxis type="category" dataKey="type" tick={{ fontSize: 11 }} stroke="#9CA3AF" width={90} />
              <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, 'Cost']} contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Bar dataKey="cost" fill="#1E3A8A" radius={[0, 4, 4, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Active Improvements */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Active Improvements</h3>
            <button className="text-xs text-[#1E3A8A] font-medium hover:underline flex items-center gap-1">
              View All <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {improvements.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                  item.status === 'completed' ? 'bg-green-100' :
                  item.status === 'in-progress' ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  {item.status === 'completed' ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : item.status === 'in-progress' ? (
                    <Zap className="w-4 h-4 text-blue-600" />
                  ) : (
                    <Clock className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-gray-700 truncate">{item.title}</div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1">
                    <div
                      className={`h-1.5 rounded-full ${
                        item.status === 'completed' ? 'bg-green-500' :
                        item.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0">{item.progress}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Alerts & Notifications</h3>
          <div className="space-y-3">
            {alerts.map((alert, i) => (
              <div key={i} className={`flex items-start gap-3 p-3 rounded-lg ${
                alert.severity === 'critical' ? 'bg-red-50 border border-red-100' :
                alert.severity === 'warning' ? 'bg-amber-50 border border-amber-100' :
                'bg-blue-50 border border-blue-100'
              }`}>
                <AlertTriangle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                  alert.severity === 'critical' ? 'text-red-500' :
                  alert.severity === 'warning' ? 'text-amber-500' : 'text-blue-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700">{alert.text}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
