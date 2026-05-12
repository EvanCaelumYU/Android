import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Check, AlertCircle, ArrowRight } from 'lucide-react';
import { useAppContext, RESUME_PROJECT, RAG_PROJECT, RESUME_CAL, RAG_CAL } from '../context/AppContext';
import { AgentConfirmSheet } from '../components/AgentConfirmSheet';

const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif";
const GREEN = '#4ADE80';
const GREEN_TEXT = '#0a1c10';

const gaps = [
  { id: 1, label: '缺少产品经理实习经历', severity: 'high' },
  { id: 2, label: '缺少完整项目经历', severity: 'high' },
  { id: 3, label: '没有系统接触过 RAG 相关知识', severity: 'medium' },
];

export function SkillPage() {
  const navigate = useNavigate();
  const { addExecutionProject, addCalendarItem, isProjectInExecution } = useAppContext();
  const [showResumeSheet, setShowResumeSheet] = useState(false);
  const [showRagSheet, setShowRagSheet] = useState(false);

  const resumeAdded = isProjectInExecution('resume-delivery');
  const ragAdded = isProjectInExecution('rag-course');

  const handleResumeConfirm = () => {
    addExecutionProject(RESUME_PROJECT);
    addCalendarItem(RESUME_CAL);
    setShowResumeSheet(false);
    navigate('/execute');
  };

  const handleRagConfirm = () => {
    addExecutionProject(RAG_PROJECT);
    addCalendarItem(RAG_CAL);
    setShowRagSheet(false);
    navigate('/execute');
  };

  return (
    <div className="flex flex-col px-5" style={{ fontFamily: FONT, position: 'relative' }}>

      {/* Background beams */}
      <div style={{ position: 'absolute', top: '-40px', left: '-20px', right: '-20px', height: '60%', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(ellipse 100% 52% at 78% -8%, rgba(220,235,230,0.12) 0%, rgba(200,220,215,0.05) 32%, transparent 64%)' }} />
      <div style={{ position: 'absolute', top: '-20px', left: '-20px', right: '-20px', height: '40%', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(ellipse 65% 45% at 12% -5%, rgba(210,230,225,0.07) 0%, transparent 55%)' }} />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Header */}
        <div style={{ marginBottom: '22px', paddingTop: '2px' }}>
          <p style={{ fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.42)', marginBottom: '6px' }}>Career OS</p>
          <h2 style={{ fontSize: '24px', fontWeight: 500, letterSpacing: '-0.4px', lineHeight: 1.25, color: 'rgba(255,255,255,0.95)' }}>Skills</h2>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.42)', marginTop: '3px' }}>能力路线图</p>
        </div>

        {/* ── Goal card — dark outer container ──────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="relative overflow-hidden rounded-[26px]"
          style={{ marginBottom: '20px' }}
        >
          <div className="absolute inset-0 rounded-[26px]" style={{ background: 'rgba(10,24,16,0.82)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }} />
          <div className="absolute inset-0 rounded-[26px]" style={{ border: '1px solid rgba(255,255,255,0.13)' }} />
          <div className="absolute top-0 inset-x-0" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.28) 25%, rgba(255,255,255,0.28) 75%, transparent)' }} />
          <div className="absolute top-0 inset-x-0 rounded-t-[26px]" style={{ height: '38%', background: 'linear-gradient(180deg, rgba(255,255,255,0.032) 0%, transparent 100%)' }} />

          <div style={{ position: 'relative', padding: '22px 22px 20px' }}>

            {/* Label row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <div style={{ position: 'relative', width: '8px', height: '8px' }}>
                <motion.div animate={{ scale: [1, 2.2], opacity: [0.6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }} style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN }} />
                <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN, boxShadow: `0 0 6px ${GREEN}80` }} />
              </div>
              <p style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.50)' }}>Target Role</p>
            </div>

            {/* Main title */}
            <h1 style={{ fontSize: '26px', fontWeight: 600, letterSpacing: '-0.5px', lineHeight: 1.15, color: 'rgba(255,255,255,0.96)', marginBottom: '5px' }}>
              字节跳动 AI 产品经理
            </h1>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.40)', marginBottom: '18px' }}>毕业后 · 2027届</p>

            {/* Nested inner card — gap summary */}
            <div style={{ position: 'relative', background: 'rgba(255,255,255,0.07)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.09)', overflow: 'hidden' }}>
              {/* Orange left bar */}
              <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '3px', background: 'linear-gradient(to bottom, rgba(251,146,60,0.90), rgba(251,146,60,0.35))' }} />
              <div style={{ padding: '12px 14px 12px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(251,146,60,0.80)', marginBottom: '5px' }}>Skill Gap</p>
                  <p style={{ fontSize: '13px', lineHeight: 1.45, color: 'rgba(255,255,255,0.75)' }}>当前能力差距拆解中</p>
                  <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.40)', marginTop: '3px' }}>实习经历、项目经历与相关课程认知</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
                  <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(251,146,60,0.80)' }} />
                  <span style={{ fontSize: '12px', fontWeight: 500, color: 'rgba(251,146,60,0.75)' }}>3项缺口</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Skill gaps ─────────────────────────────────────── */}
        <p style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)', marginBottom: '10px', paddingLeft: '2px' }}>当前能力缺口</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
          {gaps.map((gap, i) => (
            <motion.div
              key={gap.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className="relative overflow-hidden rounded-[16px]"
            >
              <div className="absolute inset-0 rounded-[16px]" style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }} />
              {/* Severity left bar */}
              <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '3px', background: gap.severity === 'high' ? 'linear-gradient(to bottom, rgba(251,146,60,0.80), rgba(251,146,60,0.30))' : 'rgba(255,255,255,0.15)', borderRadius: '3px 0 0 3px' }} />
              <div className="absolute inset-0 rounded-[16px]" style={{ border: `1px solid ${gap.severity === 'high' ? 'rgba(251,146,60,0.16)' : 'rgba(255,255,255,0.08)'}` }} />
              <div style={{ position: 'relative', padding: '11px 14px 11px 18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <AlertCircle style={{ width: '13px', height: '13px', flexShrink: 0, color: gap.severity === 'high' ? 'rgba(251,146,60,0.70)' : 'rgba(255,255,255,0.28)' }} />
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', flex: 1 }}>{gap.label}</span>
                {gap.severity === 'high' && (
                  <span style={{ fontSize: '10px', color: 'rgba(251,146,60,0.70)', background: 'rgba(251,146,60,0.08)', border: '1px solid rgba(251,146,60,0.16)', borderRadius: '100px', padding: '2px 8px', whiteSpace: 'nowrap' }}>关键</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Recommended actions ─────────────────────────────── */}
        <p style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)', marginBottom: '12px', paddingLeft: '2px' }}>当前最值得执行的行动</p>

        {/* Action 1: Resume */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="relative overflow-hidden rounded-[24px]" style={{ marginBottom: '12px' }}
        >
          <div className="absolute inset-0 rounded-[24px]" style={{ background: 'rgba(10,24,16,0.78)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' }} />
          <div className="absolute inset-0 rounded-[24px]" style={{ border: '1px solid rgba(255,255,255,0.12)' }} />
          <div className="absolute top-0 inset-x-0" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.24) 25%, rgba(255,255,255,0.24) 75%, transparent)' }} />

          <div style={{ position: 'relative', padding: '20px 20px 18px' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '14px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '12px', background: 'rgba(74,222,128,0.12)', border: '1px solid rgba(74,222,128,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: GREEN }}>01</span>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '16px', fontWeight: 500, color: 'rgba(255,255,255,0.92)', marginBottom: '4px' }}>简历在 Boss 上海投</p>
                <p style={{ fontSize: '12px', lineHeight: 1.5, color: 'rgba(255,255,255,0.48)' }}>解决实习经历与项目经历的核心缺口</p>
              </div>
            </div>

            {/* Nested tag block */}
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', padding: '10px 12px', marginBottom: '16px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {['实习经历', '项目经历'].map((tag) => (
                <span key={tag} style={{ padding: '3px 10px', borderRadius: '100px', background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.16)', fontSize: '11px', color: 'rgba(110,231,183,0.75)' }}>↑ {tag}</span>
              ))}
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '10px' }}>
              <motion.button whileTap={{ scale: 0.97 }} style={{ flex: 1, padding: '11px 0', borderRadius: '13px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.58)', fontSize: '13px', fontFamily: FONT, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                查看详情
                <ArrowRight style={{ width: '12px', height: '12px' }} />
              </motion.button>

              {resumeAdded ? (
                <motion.button whileTap={{ scale: 0.97 }} onClick={() => navigate('/execute')} style={{ flex: 1, padding: '11px 0', borderRadius: '13px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.40)', fontSize: '13px', fontFamily: FONT, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <Check style={{ width: '12px', height: '12px', opacity: 0.6 }} />
                  已在执行中
                </motion.button>
              ) : (
                <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowResumeSheet(true)} style={{ flex: 1, padding: '11px 0', borderRadius: '13px', background: GREEN, border: 'none', color: GREEN_TEXT, fontSize: '13px', fontFamily: FONT, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 16px rgba(74,222,128,0.28)' }}>
                  加入日程
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Action 2: RAG Course */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}
          className="relative overflow-hidden rounded-[24px]"
        >
          <div className="absolute inset-0 rounded-[24px]" style={{ background: 'rgba(10,24,16,0.78)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' }} />
          <div className="absolute inset-0 rounded-[24px]" style={{ border: '1px solid rgba(255,255,255,0.12)' }} />
          <div className="absolute top-0 inset-x-0" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.24) 25%, rgba(255,255,255,0.24) 75%, transparent)' }} />

          <div style={{ position: 'relative', padding: '20px 20px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '14px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '12px', background: 'rgba(192,132,252,0.12)', border: '1px solid rgba(192,132,252,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'rgba(216,180,254,0.90)' }}>02</span>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '16px', fontWeight: 500, color: 'rgba(255,255,255,0.92)', marginBottom: '4px' }}>RAG 课程学习</p>
                <p style={{ fontSize: '12px', lineHeight: 1.5, color: 'rgba(255,255,255,0.48)' }}>建立 AI 工程基础认知，补全 RAG 知识缺口</p>
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', padding: '10px 12px', marginBottom: '16px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {['RAG 知识', 'AI 工程认知'].map((tag) => (
                <span key={tag} style={{ padding: '3px 10px', borderRadius: '100px', background: 'rgba(192,132,252,0.08)', border: '1px solid rgba(192,132,252,0.16)', fontSize: '11px', color: 'rgba(216,180,254,0.70)' }}>↑ {tag}</span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <motion.button whileTap={{ scale: 0.97 }} style={{ flex: 1, padding: '11px 0', borderRadius: '13px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.58)', fontSize: '13px', fontFamily: FONT, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                查看详情
                <ArrowRight style={{ width: '12px', height: '12px' }} />
              </motion.button>

              {ragAdded ? (
                <motion.button whileTap={{ scale: 0.97 }} onClick={() => navigate('/execute')} style={{ flex: 1, padding: '11px 0', borderRadius: '13px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.40)', fontSize: '13px', fontFamily: FONT, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <Check style={{ width: '12px', height: '12px', opacity: 0.6 }} />
                  已在执行中
                </motion.button>
              ) : (
                <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowRagSheet(true)} style={{ flex: 1, padding: '11px 0', borderRadius: '13px', background: GREEN, border: 'none', color: GREEN_TEXT, fontSize: '13px', fontFamily: FONT, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 16px rgba(74,222,128,0.28)' }}>
                  加入日程
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>

      </div>

      <AgentConfirmSheet isOpen={showResumeSheet} onClose={() => setShowResumeSheet(false)} onConfirm={handleResumeConfirm} projectTitle="简历在 Boss 上海投" description="识别到 agent 可代执行，是否交由 agent 代执行？" confirmLabel="同意并交由 agent 执行" />
      <AgentConfirmSheet isOpen={showRagSheet} onClose={() => setShowRagSheet(false)} onConfirm={handleRagConfirm} projectTitle="RAG 课程学习" description="识别到 agent 可部分执行，是否交由 agent 部分执行？" confirmLabel="同意并交由 agent 部分执行" />
    </div>
  );
}
