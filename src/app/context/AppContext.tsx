import { createContext, useContext, useState, ReactNode } from 'react';

export interface Agent {
  name: string;
  task: string;
  progress: number;
  running: boolean;
}

export interface ExecutionProject {
  id: string;
  title: string;
  currentTask: string;
  progress: number;
  stage: string;
  agents: Agent[];
  deliverables: string[];
}

export interface CalendarItem {
  id: string;
  title: string;
  date: string; // 'YYYY-MM-DD'
  type: 'task' | 'event' | 'deadline';
  color: 'emerald' | 'blue' | 'purple' | 'orange';
}

interface AppContextValue {
  executionProjects: ExecutionProject[];
  calendarItems: CalendarItem[];
  addExecutionProject: (project: ExecutionProject) => void;
  addCalendarItem: (item: CalendarItem) => void;
  isProjectInExecution: (id: string) => boolean;
  isItemInCalendar: (id: string) => boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [executionProjects, setExecutionProjects] = useState<ExecutionProject[]>([]);
  const [calendarItems, setCalendarItems] = useState<CalendarItem[]>([]);

  const addExecutionProject = (project: ExecutionProject) => {
    setExecutionProjects((prev) => {
      if (prev.some((p) => p.id === project.id)) return prev;
      return [...prev, project];
    });
  };

  const addCalendarItem = (item: CalendarItem) => {
    setCalendarItems((prev) => {
      if (prev.some((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
  };

  const isProjectInExecution = (id: string) =>
    executionProjects.some((p) => p.id === id);

  const isItemInCalendar = (id: string) =>
    calendarItems.some((i) => i.id === id);

  return (
    <AppContext.Provider
      value={{
        executionProjects,
        calendarItems,
        addExecutionProject,
        addCalendarItem,
        isProjectInExecution,
        isItemInCalendar,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}

// ─── Pre-defined Project Templates ────────────────────────────────────────────

export const STANFORD_PROJECT: ExecutionProject = {
  id: 'stanford-research',
  title: '斯坦福暑研报名',
  currentTask: 'OpenClaw 正在读取本地项目经历',
  progress: 22,
  stage: '材料准备阶段',
  agents: [
    { name: 'OpenClaw', task: '读取本地项目经历', progress: 85, running: true },
    { name: 'ChatGPT', task: '优化简历内容', progress: 38, running: true },
    { name: 'Figma', task: '优化简历排版', progress: 12, running: false },
    { name: 'OpenClaw', task: '访问公众号网址并填写报名信息', progress: 0, running: false },
  ],
  deliverables: ['Stanford暑研申请材料.docx', 'Stanford暑研填写记录.docx'],
};

export const RESUME_PROJECT: ExecutionProject = {
  id: 'resume-delivery',
  title: '简历投递',
  currentTask: 'ChatGPT 正在优化简历内容',
  progress: 18,
  stage: '简历内容优化阶段',
  agents: [
    { name: 'OpenClaw', task: '读取本地项目经历', progress: 90, running: false },
    { name: 'ChatGPT', task: '优化简历内容', progress: 54, running: true },
    { name: 'Figma', task: '优化简历排版', progress: 20, running: true },
    { name: 'OpenClaw', task: '批量投递简历', progress: 0, running: false },
  ],
  deliverables: ['简历投递成果报告.docx'],
};

export const RAG_PROJECT: ExecutionProject = {
  id: 'rag-course',
  title: 'RAG 课程搜索遴选',
  currentTask: 'OpenClaw 正在搜索全网 RAG 课程',
  progress: 35,
  stage: '课程信息收集阶段',
  agents: [
    { name: 'OpenClaw', task: '搜索全网 RAG 课程信息', progress: 72, running: true },
    { name: 'ChatGPT', task: '整理课程优先级和学习顺序', progress: 35, running: true },
    { name: 'Gemini', task: '生成课程比较总结', progress: 8, running: false },
  ],
  deliverables: ['RAG课程比较总结.docx'],
};

// ─── Pre-defined Calendar Item Templates ──────────────────────────────────────

export const STANFORD_CAL: CalendarItem = {
  id: 'stanford-research',
  title: '斯坦福暑研报名',
  date: '2026-04-02',
  type: 'deadline',
  color: 'emerald',
};

export const RESUME_CAL: CalendarItem = {
  id: 'resume-delivery',
  title: '简历在 Boss 上海投',
  date: '2026-04-10',
  type: 'task',
  color: 'emerald',
};

export const RAG_CAL: CalendarItem = {
  id: 'rag-course',
  title: 'RAG 课程搜索遴选',
  date: '2026-04-15',
  type: 'task',
  color: 'emerald',
};
