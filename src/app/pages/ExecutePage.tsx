import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, X, ArrowRight, Play, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import type { ExecutionProject } from '../context/AppContext';

const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif";
const GREEN = '#4ADE80';

// ─── Animated progress bar ──────────────────────────────────────────────────

function AnimatedProgressBar({ value, running, delay = 0 }: { value: number; running: boolean; delay?: number }) {
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div style={{ width: '100%', height: '3px', background: 'rgba(255,255,255,0.08)', borderRadius: '100px', overflow: 'hidden' }}>
      <motion.div
        style={{ height: '100%', borderRadius: '100px', background: 'linear-gradient(90deg, #34d399, #6ee7b7)', position: 'relative', overflow: 'hidden' }}
        initial={{ width: 0 }}
        animate={{ width: animated ? `${value}%` : 0 }}
        transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
      >
        {running && (
          <motion.div
            style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.30) 50%, transparent 100%)' }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear', repeatDelay: 0.8 }}
          />
        )}
      </motion.div>
    </div>
  );
}

// ─── Project card ────────────────────────────────────────────────────────────

function ProjectCard({ project, index, onPress }: { project: ExecutionProject; index: number; onPress: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.38 }}
      whileTap={{ scale: 0.985 }}
      onClick={onPress}
      className="relative overflow-hidden rounded-[24px]"
      style={{ cursor: 'pointer' }}
    >
      {/* Outer dark glass */}
      <div className="absolute inset-0 rounded-[24px]" style={{ background: 'rgba(10,24,16,0.82)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }} />
      <div className="absolute inset-0 rounded-[24px]" style={{ border: '1px solid rgba(255,255,255,0.13)' }} />
      <div className="absolute top-0 inset-x-0" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.26) 25%, rgba(255,255,255,0.26) 75%, transparent)' }} />
      <div className="absolute top-0 inset-x-0 rounded-t-[24px]" style={{ height: '38%', background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, transparent 100%)' }} />

      <div style={{ position: 'relative', padding: '20px 20px 18px' }}>

        {/* Running indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <div style={{ position: 'relative', width: '7px', height: '7px' }}>
            <motion.div animate={{ scale: [1, 2.2], opacity: [0.6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }} style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN }} />
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN }} />
          </div>
          <span style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.50)' }}>进行中</span>
        </div>

        {/* Project title */}
        <p style={{ fontSize: '20px', fontWeight: 500, letterSpacing: '-0.3px', lineHeight: 1.2, color: 'rgba(255,255,255,0.95)', marginBottom: '16px' }}>
          {project.title}
        </p>

        {/* Nested inner card — current task */}
        <div style={{ position: 'relative', background: 'rgba(255,255,255,0.07)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.09)', overflow: 'hidden', marginBottom: '16px' }}>
          {/* Green left bar */}
          <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '3px', background: `linear-gradient(to bottom, ${GREEN}, rgba(52,211,153,0.4))` }} />
          <div style={{ padding: '12px 14px 12px 18px' }}>
            <p style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: GREEN, opacity: 0.80, marginBottom: '6px' }}>Current Task</p>
            <p style={{ fontSize: '13px', lineHeight: 1.45, color: 'rgba(255,255,255,0.80)' }}>{project.currentTask}</p>
          </div>
        </div>

        {/* Progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
          <div style={{ flex: 1 }}>
            <AnimatedProgressBar value={project.progress} running={true} delay={100 + index * 80} />
          </div>
          <span style={{ fontSize: '18px', fontWeight: 500, color: GREEN, flexShrink: 0, lineHeight: 1 }}>{project.progress}%</span>
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.38)' }}>{project.agents.length} 个 Agent 执行中</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'rgba(255,255,255,0.28)' }}>
            <span style={{ fontSize: '11px' }}>查看详情</span>
            <ChevronRight style={{ width: '12px', height: '12px' }} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Bottom sheet ────────────────────────────────────────────────────────────

function ProjectSheet({ project, onClose }: { project: ExecutionProject; onClose: () => void }) {
  return (
    <>
      <motion.div
        key="sheet-backdrop"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="fixed inset-0 bg-black/60 z-[55]"
        onClick={onClose}
      />
      <motion.div
        key="sheet-panel"
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 36, mass: 0.8 }}
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-[60]"
      >
        <div className="relative rounded-t-[32px] overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'rgba(8,18,12,0.97)', backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)' }} />
          <div className="absolute inset-0 rounded-t-[32px]" style={{ border: '1px solid rgba(255,255,255,0.12)', borderBottom: 'none' }} />
          <div className="absolute top-0 left-10 right-10" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.22) 30%, rgba(255,255,255,0.22) 70%, transparent)' }} />

          <div className="relative" style={{ fontFamily: FONT }}>
            {/* Drag handle */}
            <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '12px', paddingBottom: '4px' }}>
              <div style={{ width: '36px', height: '4px', borderRadius: '100px', background: 'rgba(255,255,255,0.18)' }} />
            </div>

            <div style={{ padding: '12px 20px 32px', maxHeight: '75vh', overflowY: 'auto', scrollbarWidth: 'none' }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '4px' }}>
                <div style={{ flex: 1, paddingRight: '12px' }}>
                  <p style={{ fontSize: '18px', fontWeight: 500, color: 'rgba(255,255,255,0.95)', marginBottom: '4px' }}>{project.title}</p>
                  <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)' }}>当前阶段：{project.stage}</p>
                </div>
                <motion.button whileTap={{ scale: 0.9 }} onClick={onClose} style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, cursor: 'pointer' }}>
                  <X style={{ width: '13px', height: '13px', color: 'rgba(255,255,255,0.55)' }} />
                </motion.button>
              </div>

              {/* Overall progress */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '14px', marginBottom: '20px' }}>
                <div style={{ flex: 1 }}>
                  <AnimatedProgressBar value={project.progress} running={true} delay={100} />
                </div>
                <span style={{ fontSize: '16px', fontWeight: 500, color: GREEN, flexShrink: 0 }}>{project.progress}%</span>
              </div>

              <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '20px' }} />

              {/* Agents */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '20px' }}>
                {project.agents.map((agent, idx) => (
                  <div key={`${agent.name}-${idx}`}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ position: 'relative', width: '6px', height: '6px', flexShrink: 0 }}>
                          {agent.running && <motion.div animate={{ scale: [1, 2.2], opacity: [0.6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }} style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN }} />}
                          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: agent.running ? GREEN : 'rgba(255,255,255,0.25)' }} />
                        </div>
                        <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.88)' }}>{agent.name}</span>
                      </div>
                      <span style={{ fontSize: '12px', color: 'rgba(74,222,128,0.80)' }}>{agent.progress}%</span>
                    </div>
                    <p style={{ fontSize: '12px', lineHeight: 1.55, color: 'rgba(255,255,255,0.45)', paddingLeft: '14px', marginBottom: '8px' }}>{agent.task}</p>
                    <div style={{ paddingLeft: '14px' }}>
                      <AnimatedProgressBar value={agent.progress} running={agent.running} delay={200 + idx * 120} />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '16px' }} />

              {/* Deliverables */}
              <p style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)', marginBottom: '12px' }}>Deliverables</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {project.deliverables.map((file) => (
                  <motion.div key={file} whileTap={{ scale: 0.98 }} className="relative overflow-hidden rounded-[16px]" style={{ cursor: 'pointer' }}>
                    <div className="absolute inset-0 rounded-[16px]" style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }} />
                    <div className="absolute inset-0 rounded-[16px]" style={{ border: '1px solid rgba(255,255,255,0.09)' }} />
                    <div style={{ position: 'relative', padding: '11px 14px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: 'rgba(74,222,128,0.10)', border: '1px solid rgba(74,222,128,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <FileText style={{ width: '13px', height: '13px', color: GREEN }} />
                      </div>
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.72)', flex: 1 }}>{file}</span>
                      <ArrowRight style={{ width: '13px', height: '13px', color: 'rgba(255,255,255,0.22)' }} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}

// ─── Empty state ─────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: '48px', paddingBottom: '32px', textAlign: 'center' }}
    >
      <div style={{ width: '64px', height: '64px', borderRadius: '22px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
        <Play style={{ width: '22px', height: '22px', color: 'rgba(255,255,255,0.20)' }} />
      </div>
      <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.55)', marginBottom: '8px' }}>当前还没有待执行项目</p>
      <p style={{ fontSize: '12px', lineHeight: 1.65, color: 'rgba(255,255,255,0.30)' }}>
        当你在其他页面选择交由 agent 执行后，<br />项目将自动出现在这里
      </p>
    </motion.div>
  );
}

// ─── Main page ───────────────────────────────────────────────────────────────

export function ExecutePage() {
  const { executionProjects } = useAppContext();
  const [selectedProject, setSelectedProject] = useState<ExecutionProject | null>(null);
  const activeAgents = executionProjects.reduce((acc, p) => acc + p.agents.filter(a => a.running).length, 0);

  return (
    <div className="flex flex-col px-5" style={{ fontFamily: FONT, position: 'relative' }}>

      {/* Background beams */}
      <div style={{ position: 'absolute', top: '-40px', left: '-20px', right: '-20px', height: '55%', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(ellipse 95% 50% at 70% -8%, rgba(220,235,230,0.10) 0%, rgba(200,220,215,0.04) 35%, transparent 65%)' }} />
      <div style={{ position: 'absolute', top: '-20px', left: '-20px', right: '-20px', height: '35%', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(ellipse 60% 45% at 20% -5%, rgba(210,230,225,0.06) 0%, transparent 55%)' }} />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Header */}
        <div style={{ marginBottom: '22px', paddingTop: '2px' }}>
          <p style={{ fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.42)', marginBottom: '6px' }}>Career OS</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 500, letterSpacing: '-0.4px', lineHeight: 1.25, color: 'rgba(255,255,255,0.95)' }}>Execution</h2>
            {executionProjects.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingBottom: '3px' }}>
                <div style={{ position: 'relative', width: '6px', height: '6px' }}>
                  <motion.div animate={{ scale: [1, 2.2], opacity: [0.6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }} style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN }} />
                  <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN }} />
                </div>
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}>{activeAgents} Agents</span>
              </div>
            )}
          </div>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.42)', marginTop: '3px' }}>
            {executionProjects.length > 0 ? `${executionProjects.length} 个项目进行中` : '当前没有待执行项目'}
          </p>
        </div>

        {/* Content */}
        {executionProjects.length === 0 ? (
          <EmptyState />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <p style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)', paddingLeft: '2px', marginBottom: '0px' }}>Active Projects</p>
            {executionProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onPress={() => setSelectedProject(project)}
              />
            ))}
            <p style={{ textAlign: 'center', fontSize: '11px', color: 'rgba(255,255,255,0.22)', paddingTop: '4px' }}>点击项目查看 Agent 执行详情</p>
          </div>
        )}

        {/* Bottom sheet */}
        <AnimatePresence>
          {selectedProject && (
            <ProjectSheet
              key={selectedProject.id}
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
