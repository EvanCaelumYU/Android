import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { Check, ArrowRight } from 'lucide-react';
import { useAppContext, STANFORD_PROJECT, STANFORD_CAL } from '../context/AppContext';
import { AgentConfirmSheet } from '../components/AgentConfirmSheet';

const timelineNodes = [
  { id: 1, date: '3.23', label: '港大暑研', past: true },
  { id: 2, date: '4.2', label: '新国立暑研', past: false },
  { id: 3, date: '4.6', label: 'UCLA 暑课', past: false },
  { id: 4, date: '10.2', label: '港大申请 DDL', past: false },
  { id: 5, date: '12.15', label: '纽约大学申请 DDL', past: false },
];

const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif";
const GREEN_SOLID = '#4ADE80';
const GREEN_DARK_TEXT = '#0a1c10';

export function HomePage() {
  const navigate = useNavigate();
  const { addExecutionProject, addCalendarItem, isProjectInExecution } = useAppContext();
  const [showConfirmSheet, setShowConfirmSheet] = useState(false);
  const [selectedNode, setSelectedNode] = useState(2);
  const scrollRef = useRef<HTMLDivElement>(null);

  const alreadyInExecution = isProjectInExecution('stanford-research');

  const handleAddToSchedule = () => {
    if (alreadyInExecution) return;
    setShowConfirmSheet(true);
  };

  const handleConfirm = () => {
    addExecutionProject(STANFORD_PROJECT);
    addCalendarItem(STANFORD_CAL);
    setShowConfirmSheet(false);
    navigate('/execute');
  };

  return (
    <div
      className="flex flex-col px-5"
      style={{ fontFamily: FONT, position: 'relative' }}
    >
      {/* ── 背景高光束 ─────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          top: '-40px', left: '-20px', right: '-20px',
          height: '70%',
          pointerEvents: 'none',
          zIndex: 0,
          background:
            'radial-gradient(ellipse 110% 55% at 80% -5%, rgba(220,240,230,0.13) 0%, rgba(200,225,210,0.05) 35%, transparent 65%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-20px', left: '-20px', right: '-20px',
          height: '45%',
          pointerEvents: 'none',
          zIndex: 0,
          background:
            'radial-gradient(ellipse 70% 50% at 12% -5%, rgba(210,235,220,0.07) 0%, transparent 55%)',
        }}
      />

      {/* ── 内容层 ────────────────────────────── */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* ── Header ──────────────────────────── */}
        <div style={{ marginBottom: '22px', paddingTop: '2px' }}>
          <p style={{
            fontFamily: FONT, fontSize: '10px', letterSpacing: '0.22em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.42)',
            marginBottom: '6px',
          }}>
            Career OS
          </p>
          <h2 style={{
            fontFamily: FONT, fontSize: '24px', fontWeight: 500,
            letterSpacing: '-0.4px', lineHeight: 1.25,
            color: 'rgba(255,255,255,0.95)',
          }}>
            Home
          </h2>
        </div>

        {/* ══════════════════════════════════════════
            HERO CARD — 三层悬浮结构
            层 1: 外层深色玻璃容器
            层 2: 嵌套内卡 (含绿色左侧高亮条)
            层 3: 实色绿按钮
        ══════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="relative overflow-hidden rounded-[26px]"
          style={{ marginBottom: '12px' }}
        >
          {/* 层 1 — 外层玻璃材质 */}
          <div className="absolute inset-0 rounded-[26px]" style={{
            background: 'rgba(10,24,16,0.82)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }} />
          <div className="absolute inset-0 rounded-[26px]" style={{
            border: '1px solid rgba(255,255,255,0.13)',
          }} />
          {/* 顶边高光 */}
          <div className="absolute top-0 inset-x-0" style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 25%, rgba(255,255,255,0.28) 75%, transparent 100%)',
          }} />
          {/* 顶部内侧光晕 */}
          <div className="absolute top-0 inset-x-0 rounded-t-[26px]" style={{
            height: '35%',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.035) 0%, transparent 100%)',
          }} />

          <div style={{ position: 'relative', padding: '22px 20px 20px' }}>

            {/* 阶段标签行 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              {/* 动态绿色脉冲点 */}
              <div style={{ position: 'relative', width: '8px', height: '8px' }}>
                <motion.div
                  animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  style={{
                    position: 'absolute', inset: 0, borderRadius: '50%',
                    background: GREEN_SOLID,
                  }}
                />
                <div style={{
                  position: 'absolute', inset: 0, borderRadius: '50%',
                  background: GREEN_SOLID,
                  boxShadow: `0 0 6px ${GREEN_SOLID}80`,
                }} />
              </div>
              <p style={{
                fontFamily: FONT, fontSize: '10px', letterSpacing: '0.2em',
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.50)',
              }}>
                Current Stage
              </p>
            </div>

            {/* 主目标标题 — 最大视觉焦点 */}
            <h1 style={{
              fontFamily: FONT, fontSize: '34px', fontWeight: 600,
              letterSpacing: '-0.8px', lineHeight: 1.08,
              color: 'rgba(255,255,255,0.97)',
              marginBottom: '20px',
            }}>
              出国留学
            </h1>

            {/* 层 2 — 嵌套内卡：最紧急事项 */}
            <div style={{
              position: 'relative',
              background: 'rgba(255,255,255,0.08)',
              borderRadius: '18px',
              border: '1px solid rgba(255,255,255,0.10)',
              overflow: 'hidden',
              marginBottom: '16px',
            }}>
              {/* 绿色左侧高亮条 */}
              <div style={{
                position: 'absolute', top: 0, left: 0, bottom: 0,
                width: '3px',
                background: `linear-gradient(to bottom, ${GREEN_SOLID}, rgba(52,211,153,0.5))`,
              }} />

              <div style={{
                padding: '14px 14px 14px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}>
                <div style={{ flex: 1 }}>
                  <p style={{
                    fontFamily: FONT, fontSize: '9px', letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: GREEN_SOLID,
                    marginBottom: '8px',
                    opacity: 0.85,
                  }}>
                    Most Urgent
                  </p>
                  <p style={{
                    fontFamily: FONT, fontSize: '16px', fontWeight: 500,
                    lineHeight: 1.35, color: 'rgba(255,255,255,0.92)',
                    marginBottom: '5px',
                  }}>
                    斯坦福暑研报名
                  </p>
                  <p style={{
                    fontFamily: FONT, fontSize: '12px',
                    color: 'rgba(255,255,255,0.48)',
                  }}>
                    截止 Apr 2
                  </p>
                </div>

                {/* 箭头圆形按钮 */}
                <div style={{
                  width: '38px', height: '38px', borderRadius: '50%',
                  background: 'rgba(74,222,128,0.14)',
                  border: '1px solid rgba(74,222,128,0.28)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <ArrowRight style={{
                    width: '16px', height: '16px',
                    color: 'rgba(110,231,183,0.90)',
                  }} />
                </div>
              </div>
            </div>

            {/* 层 3 — 实色绿色 CTA 按钮 */}
            {alreadyInExecution ? (
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/execute')}
                style={{
                  width: '100%', padding: '14px 0',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: 'rgba(255,255,255,0.48)',
                  fontSize: '15px', fontFamily: FONT, fontWeight: 500,
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}
              >
                <Check style={{ width: '15px', height: '15px', opacity: 0.7 }} />
                已在执行列表中
              </motion.button>
            ) : (
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToSchedule}
                style={{
                  width: '100%', padding: '14px 0',
                  borderRadius: '14px',
                  background: GREEN_SOLID,   // ← 实色，无透明
                  border: 'none',
                  color: GREEN_DARK_TEXT,
                  fontSize: '15px', fontFamily: FONT, fontWeight: 600,
                  cursor: 'pointer',
                  textAlign: 'center',
                  boxShadow: `0 4px 20px rgba(74,222,128,0.30)`,
                }}
              >
                加入日程
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* ── AI Summary Card ──────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          className="relative overflow-hidden rounded-[20px]"
          style={{ marginBottom: '32px' }}
        >
          <div className="absolute inset-0 rounded-[20px]" style={{
            background: 'rgba(255,255,255,0.055)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }} />
          <div className="absolute inset-0 rounded-[20px]" style={{
            border: '1px solid rgba(255,255,255,0.11)',
          }} />
          <div className="absolute top-0 inset-x-0" style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.18) 35%, rgba(255,255,255,0.18) 65%, transparent 100%)',
          }} />

          <div style={{ position: 'relative', padding: '16px 20px 18px' }}>
            <p style={{
              fontFamily: FONT, fontSize: '9px', letterSpacing: '0.22em',
              textTransform: 'uppercase', color: 'rgba(255,255,255,0.42)',
              marginBottom: '10px',
            }}>
              AI Summary
            </p>
            <p style={{
              fontFamily: FONT, fontSize: '13px', lineHeight: 1.68,
              color: 'rgba(255,255,255,0.72)',
            }}>
              建议优先准备项目经历、简历内容与基础申请材料，本周完成首轮整理与提交准备
            </p>
          </div>
        </motion.div>

        {/* ── Milestones 标签 ──────────────────── */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: '10px', paddingLeft: '2px',
        }}>
          <p style={{
            fontFamily: FONT, fontSize: '9px', letterSpacing: '0.2em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.40)',
          }}>Milestones</p>
          <p style={{
            fontFamily: FONT, fontSize: '9px',
            color: 'rgba(255,255,255,0.26)',
          }}>← swipe</p>
        </div>

        {/* ── Timeline 轨道 ────────────────────── */}
        <div className="relative" style={{ margin: '0 -20px', marginBottom: '14px' }}>
          <div className="absolute left-0 top-0 bottom-0 pointer-events-none z-10" style={{
            width: '32px',
            background: 'linear-gradient(to right, #0f2e1f, transparent)',
          }} />
          <div className="absolute right-0 top-0 bottom-0 pointer-events-none z-10" style={{
            width: '32px',
            background: 'linear-gradient(to left, #0f2e1f, transparent)',
          }} />

          <div
            ref={scrollRef}
            className="overflow-x-auto"
            style={{ scrollbarWidth: 'none', paddingLeft: '30px', paddingRight: '30px' }}
          >
            <div className="relative flex items-center" style={{
              minWidth: 'max-content', paddingTop: '20px', paddingBottom: '20px',
            }}>
              {/* 轨道线 */}
              <div className="absolute" style={{
                top: '50%', left: 0, right: 0, height: '1px',
                transform: 'translateY(-50%)',
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.18) 6%, rgba(255,255,255,0.18) 94%, transparent 100%)',
              }} />

              {timelineNodes.map((node, idx) => {
                const isSelected = selectedNode === node.id;
                return (
                  <div key={node.id} style={{ display: 'flex', alignItems: 'center' }}>
                    <motion.button
                      onClick={() => setSelectedNode(node.id)}
                      whileTap={{ scale: 0.9 }}
                      className="flex flex-col items-center relative z-10"
                      style={{ minWidth: '80px', cursor: 'pointer', background: 'none', border: 'none', padding: 0 }}
                    >
                      <span style={{
                        fontFamily: FONT, fontSize: '10px', letterSpacing: '0.02em',
                        marginBottom: '7px', display: 'block', transition: 'color 0.2s',
                        color: isSelected ? GREEN_SOLID
                          : node.past ? 'rgba(255,255,255,0.28)'
                          : 'rgba(255,255,255,0.55)',
                      }}>
                        {node.date}
                      </span>

                      <div className="relative flex items-center justify-center" style={{ marginBottom: '7px' }}>
                        {isSelected && (
                          <motion.div layoutId="tlGlow" className="absolute rounded-full" style={{
                            width: '22px', height: '22px',
                            background: 'rgba(74,222,128,0.15)',
                          }} />
                        )}
                        <div className="relative z-10 rounded-full" style={{
                          width: isSelected ? '8px' : '5px',
                          height: isSelected ? '8px' : '5px',
                          transition: 'all 0.2s',
                          background: isSelected ? GREEN_SOLID
                            : node.past ? 'rgba(255,255,255,0.22)'
                            : 'rgba(255,255,255,0.42)',
                          boxShadow: isSelected ? `0 0 8px ${GREEN_SOLID}60` : 'none',
                        }} />
                      </div>

                      <span style={{
                        fontFamily: FONT, fontSize: '10px', lineHeight: 1.3,
                        textAlign: 'center', display: 'block', maxWidth: '72px',
                        transition: 'color 0.2s',
                        color: isSelected ? 'rgba(255,255,255,0.88)'
                          : node.past ? 'rgba(255,255,255,0.25)'
                          : 'rgba(255,255,255,0.52)',
                      }}>
                        {node.label}
                      </span>
                    </motion.button>

                    {idx < timelineNodes.length - 1 && (
                      <div style={{ width: '4px', flexShrink: 0 }} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── 选中节点详情 ─────────────────────── */}
        <AnimatePresence mode="wait">
          {timelineNodes.map((node) =>
            node.id === selectedNode ? (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.16 }}
                className="relative overflow-hidden rounded-[16px]"
              >
                <div className="absolute inset-0 rounded-[16px]" style={{
                  background: 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                }} />
                <div className="absolute inset-0 rounded-[16px]" style={{
                  border: '1px solid rgba(255,255,255,0.12)',
                }} />
                <div style={{
                  position: 'relative', padding: '12px 16px',
                  display: 'flex', alignItems: 'center', gap: '12px',
                }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: FONT, fontSize: '13px', color: 'rgba(255,255,255,0.85)', marginBottom: '3px' }}>
                      {node.label}
                    </p>
                    <p style={{ fontFamily: FONT, fontSize: '11px', color: 'rgba(255,255,255,0.46)' }}>
                      {node.date}
                    </p>
                  </div>
                  {!node.past && (
                    <span style={{
                      fontFamily: FONT, fontSize: '10px', letterSpacing: '0.04em',
                      color: 'rgba(255,255,255,0.55)',
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      borderRadius: '100px', padding: '3px 10px',
                      whiteSpace: 'nowrap',
                    }}>
                      即将截止
                    </span>
                  )}
                </div>
              </motion.div>
            ) : null
          )}
        </AnimatePresence>

        {/* ── Agent 确认弹窗 ─────────────────── */}
        <AgentConfirmSheet
          isOpen={showConfirmSheet}
          onClose={() => setShowConfirmSheet(false)}
          onConfirm={handleConfirm}
          projectTitle="斯坦福暑研报名"
          description="识别到 agent 可代执行，是否交由 agent 代执行？"
          confirmLabel="同意并交由 agent 执行"
        />
      </div>
    </div>
  );
}
