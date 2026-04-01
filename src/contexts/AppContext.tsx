import React, { createContext, useContext, useState, useCallback } from 'react';

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'on-hold' | 'completed' | 'planning';
  progress: number;
  impact: 'high' | 'medium' | 'low';
  startDate: string;
  endDate: string;
  members: ProjectMember[];
}

export interface ProjectMember {
  id: string;
  name: string;
  email: string;
  role: 'Project Director' | 'Manager' | 'Engineer' | 'Observer';
  avatar?: string;
}

export interface KanbanTask {
  id: string;
  title: string;
  description: string;
  assignee: string;
  priority: 'high' | 'medium' | 'low';
  column: 'todo' | 'inprogress' | 'review' | 'done';
}

export interface GembaObservation {
  id: string;
  date: string;
  location: string;
  process: string;
  wasteCategory: string;
  description: string;
  status: 'open' | 'in-review' | 'resolved';
}

export interface ImprovementTask {
  id: string;
  task: string;
  pic: string;
  deadline: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'overdue';
}

export type PageName = 'dashboard' | 'projects' | 'productivity' | 'collaboration' | 'analytics' | 'reports' | 'settings';

interface AppContextType {
  // Auth
  isLoggedIn: boolean;
  userName: string;
  userRole: string;
  login: (email: string, password: string) => void;
  logout: () => void;

  // Sidebar
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  toggleSidebarCollapse: () => void;

  // Navigation
  currentPage: PageName;
  setCurrentPage: (page: PageName) => void;
  productivityTab: string;
  setProductivityTab: (tab: string) => void;
  collaborationTab: string;
  setCollaborationTab: (tab: string) => void;
  analyticsTab: string;
  setAnalyticsTab: (tab: string) => void;

  // Projects
  projects: Project[];
  activeProjectId: string;
  setActiveProjectId: (id: string) => void;
  activeProject: Project | undefined;
  addProject: (p: Omit<Project, 'id' | 'members' | 'progress'>) => void;

  // Kanban
  kanbanTasks: KanbanTask[];
  setKanbanTasks: React.Dispatch<React.SetStateAction<KanbanTask[]>>;
  moveKanbanTask: (taskId: string, newColumn: KanbanTask['column']) => void;

  // Gemba
  gembaObservations: GembaObservation[];
  addGembaObservation: (obs: Omit<GembaObservation, 'id'>) => void;

  // Improvement
  improvementTasks: ImprovementTask[];
  addImprovementTask: (t: Omit<ImprovementTask, 'id'>) => void;

  // Notifications
  notifications: { id: string; text: string; time: string; read: boolean }[];
  markNotificationRead: (id: string) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const defaultProjects: Project[] = [
  {
    id: 'p1',
    name: 'Assembly Line Optimization',
    description: 'Reduce cycle time and improve throughput on Line A by implementing lean manufacturing principles.',
    status: 'active',
    progress: 68,
    impact: 'high',
    startDate: '2026-01-15',
    endDate: '2026-06-30',
    members: [
      { id: 'm1', name: 'Sarah Chen', email: 'sarah@company.com', role: 'Project Director' },
      { id: 'm2', name: 'James Wilson', email: 'james@company.com', role: 'Manager' },
      { id: 'm3', name: 'Maria Garcia', email: 'maria@company.com', role: 'Engineer' },
      { id: 'm4', name: 'David Kim', email: 'david@company.com', role: 'Engineer' },
      { id: 'm5', name: 'Lisa Park', email: 'lisa@company.com', role: 'Observer' },
    ],
  },
  {
    id: 'p2',
    name: 'Quality Control Enhancement',
    description: 'Implement Six Sigma DMAIC methodology to reduce defect rate below 0.5%.',
    status: 'active',
    progress: 42,
    impact: 'high',
    startDate: '2026-02-01',
    endDate: '2026-08-15',
    members: [
      { id: 'm6', name: 'Robert Taylor', email: 'robert@company.com', role: 'Project Director' },
      { id: 'm7', name: 'Emily Zhang', email: 'emily@company.com', role: 'Manager' },
      { id: 'm8', name: 'Carlos Rivera', email: 'carlos@company.com', role: 'Engineer' },
    ],
  },
  {
    id: 'p3',
    name: 'Warehouse Layout Redesign',
    description: 'Optimize warehouse layout to reduce material handling time by 30%.',
    status: 'planning',
    progress: 15,
    impact: 'medium',
    startDate: '2026-03-01',
    endDate: '2026-09-30',
    members: [
      { id: 'm9', name: 'Anna Johnson', email: 'anna@company.com', role: 'Manager' },
      { id: 'm10', name: 'Tom Brown', email: 'tom@company.com', role: 'Engineer' },
    ],
  },
  {
    id: 'p4',
    name: 'Packaging Line Automation',
    description: 'Automate packaging process to increase output by 50% and reduce labor costs.',
    status: 'on-hold',
    progress: 25,
    impact: 'high',
    startDate: '2026-01-10',
    endDate: '2026-07-20',
    members: [
      { id: 'm11', name: 'Kevin Lee', email: 'kevin@company.com', role: 'Project Director' },
      { id: 'm12', name: 'Rachel Adams', email: 'rachel@company.com', role: 'Engineer' },
    ],
  },
  {
    id: 'p5',
    name: 'Energy Efficiency Program',
    description: 'Reduce energy consumption across plant by 20% through process optimization.',
    status: 'active',
    progress: 55,
    impact: 'medium',
    startDate: '2026-02-15',
    endDate: '2026-10-01',
    members: [
      { id: 'm13', name: 'Michael Scott', email: 'michael@company.com', role: 'Manager' },
      { id: 'm14', name: 'Priya Patel', email: 'priya@company.com', role: 'Engineer' },
    ],
  },
  {
    id: 'p6',
    name: 'Supplier Quality Management',
    description: 'Implement incoming quality inspection system and supplier scorecards.',
    status: 'completed',
    progress: 100,
    impact: 'medium',
    startDate: '2025-09-01',
    endDate: '2026-02-28',
    members: [
      { id: 'm15', name: 'Diana Ross', email: 'diana@company.com', role: 'Project Director' },
    ],
  },
];

const defaultKanbanTasks: KanbanTask[] = [
  { id: 'k1', title: 'Conduct time study on Station 3', description: 'Measure cycle times for 50 units', assignee: 'Maria Garcia', priority: 'high', column: 'todo' },
  { id: 'k2', title: 'Install new sensor array', description: 'Deploy IoT sensors on Line A', assignee: 'David Kim', priority: 'medium', column: 'todo' },
  { id: 'k3', title: 'Update SOP documentation', description: 'Revise standard operating procedures', assignee: 'Lisa Park', priority: 'low', column: 'todo' },
  { id: 'k4', title: 'Calibrate measurement tools', description: 'Annual calibration of gauges', assignee: 'Carlos Rivera', priority: 'high', column: 'inprogress' },
  { id: 'k5', title: 'Redesign workstation layout', description: '5S implementation at Station 5', assignee: 'James Wilson', priority: 'medium', column: 'inprogress' },
  { id: 'k6', title: 'Train operators on new process', description: 'Lean training for shift B', assignee: 'Emily Zhang', priority: 'high', column: 'review' },
  { id: 'k7', title: 'Validate defect reduction', description: 'Statistical analysis of defect data', assignee: 'Robert Taylor', priority: 'medium', column: 'review' },
  { id: 'k8', title: 'Implement poka-yoke fixture', description: 'Error-proofing on assembly step 4', assignee: 'Maria Garcia', priority: 'high', column: 'done' },
  { id: 'k9', title: 'Complete value stream map', description: 'Current state VSM for Line A', assignee: 'Sarah Chen', priority: 'medium', column: 'done' },
];

const defaultGemba: GembaObservation[] = [
  { id: 'g1', date: '2026-03-28', location: 'Assembly Line A', process: 'Welding', wasteCategory: 'Waiting', description: 'Operators waiting 3-5 min for parts from upstream station', status: 'open' },
  { id: 'g2', date: '2026-03-27', location: 'Packaging Area', process: 'Boxing', wasteCategory: 'Motion', description: 'Excessive walking between packing station and label printer', status: 'in-review' },
  { id: 'g3', date: '2026-03-26', location: 'Quality Lab', process: 'Inspection', wasteCategory: 'Overprocessing', description: 'Double inspection on parts already verified by inline sensors', status: 'resolved' },
  { id: 'g4', date: '2026-03-25', location: 'Warehouse', process: 'Material Handling', wasteCategory: 'Transportation', description: 'Forklift making 3 trips for what could be 1 consolidated load', status: 'open' },
  { id: 'g5', date: '2026-03-24', location: 'CNC Area', process: 'Machining', wasteCategory: 'Defects', description: 'Tool wear causing dimensional variation on 2nd shift', status: 'in-review' },
];

const defaultImprovements: ImprovementTask[] = [
  { id: 'i1', task: 'Relocate label printer to packing station', pic: 'James Wilson', deadline: '2026-04-10', status: 'in-progress' },
  { id: 'i2', task: 'Install buffer inventory between stations', pic: 'Maria Garcia', deadline: '2026-04-15', status: 'not-started' },
  { id: 'i3', task: 'Implement tool wear monitoring system', pic: 'David Kim', deadline: '2026-04-20', status: 'in-progress' },
  { id: 'i4', task: 'Consolidate warehouse pick routes', pic: 'Tom Brown', deadline: '2026-04-05', status: 'completed' },
  { id: 'i5', task: 'Remove redundant inspection step', pic: 'Emily Zhang', deadline: '2026-04-12', status: 'overdue' },
];

const defaultNotifications = [
  { id: 'n1', text: 'New observation added to Gemba Walk', time: '5 min ago', read: false },
  { id: 'n2', text: 'Kanban task "Install sensor array" moved to In Progress', time: '1 hour ago', read: false },
  { id: 'n3', text: 'Weekly OEE report is ready for review', time: '3 hours ago', read: false },
  { id: 'n4', text: 'Project milestone: Assembly Line Optimization at 68%', time: '1 day ago', read: true },
  { id: 'n5', text: 'New team member added to Quality Control Enhancement', time: '2 days ago', read: true },
];

const AppContext = createContext<AppContextType>({} as AppContextType);

export const useAppContext = () => useContext(AppContext);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('Sarah Chen');
  const [userRole, setUserRole] = useState('Project Manager');

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [currentPage, setCurrentPage] = useState<PageName>('dashboard');
  const [productivityTab, setProductivityTab] = useState('gemba');
  const [collaborationTab, setCollaborationTab] = useState('chat');
  const [analyticsTab, setAnalyticsTab] = useState('kpi');

  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [activeProjectId, setActiveProjectId] = useState('p1');

  const [kanbanTasks, setKanbanTasks] = useState<KanbanTask[]>(defaultKanbanTasks);
  const [gembaObservations, setGembaObservations] = useState<GembaObservation[]>(defaultGemba);
  const [improvementTasks, setImprovementTasks] = useState<ImprovementTask[]>(defaultImprovements);

  const [notifications, setNotifications] = useState(defaultNotifications);
  const [searchQuery, setSearchQuery] = useState('');

  const activeProject = projects.find(p => p.id === activeProjectId);

  const login = useCallback((email: string, _password: string) => {
    setIsLoggedIn(true);
    if (email.includes('sarah')) {
      setUserName('Sarah Chen');
      setUserRole('Project Director');
    } else if (email.includes('james')) {
      setUserName('James Wilson');
      setUserRole('Manager');
    } else {
      setUserName('User');
      setUserRole('Engineer');
    }
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setCurrentPage('dashboard');
  }, []);

  const toggleSidebar = useCallback(() => setSidebarOpen(p => !p), []);
  const toggleSidebarCollapse = useCallback(() => setSidebarCollapsed(p => !p), []);

  const addProject = useCallback((p: Omit<Project, 'id' | 'members' | 'progress'>) => {
    const newProject: Project = {
      ...p,
      id: 'p' + Date.now(),
      members: [],
      progress: 0,
    };
    setProjects(prev => [...prev, newProject]);
  }, []);

  const moveKanbanTask = useCallback((taskId: string, newColumn: KanbanTask['column']) => {
    setKanbanTasks(prev => prev.map(t => t.id === taskId ? { ...t, column: newColumn } : t));
  }, []);

  const addGembaObservation = useCallback((obs: Omit<GembaObservation, 'id'>) => {
    setGembaObservations(prev => [{ ...obs, id: 'g' + Date.now() }, ...prev]);
  }, []);

  const addImprovementTask = useCallback((t: Omit<ImprovementTask, 'id'>) => {
    setImprovementTasks(prev => [...prev, { ...t, id: 'i' + Date.now() }]);
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  return (
    <AppContext.Provider value={{
      isLoggedIn, userName, userRole, login, logout,
      sidebarOpen, sidebarCollapsed, toggleSidebar, toggleSidebarCollapse,
      currentPage, setCurrentPage, productivityTab, setProductivityTab,
      collaborationTab, setCollaborationTab, analyticsTab, setAnalyticsTab,
      projects, activeProjectId, setActiveProjectId, activeProject, addProject,
      kanbanTasks, setKanbanTasks, moveKanbanTask,
      gembaObservations, addGembaObservation,
      improvementTasks, addImprovementTask,
      notifications, markNotificationRead,
      searchQuery, setSearchQuery,
    }}>
      {children}
    </AppContext.Provider>
  );
};
