import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarDays, Check, Clock, Bot, RefreshCw, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import type { CalendarItem } from '../context/AppContext';

const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif";
const GREEN = '#4ADE80';
const GREEN_TEXT = '#0a1c10';

interface Opportunity {
  id: string;
  title: string;
  org: string;
  date: string;
  calDate: string;
  tags: string[];
  hot: boolean;
  calColor: CalendarItem['color'];
}

const opportunities: Opportunity[] = [
  { id: 'bytedance-event', title: '字节跳动校招宣讲会', org: '字节跳动', date: '4月8日', calDate: '2026-04-08', tags: ['校招', '互联网', '宣讲会'], hot: true, calColor: 'blue' },
  { id: 'tencent-event', title: '腾讯宣讲会', org: '腾讯', date: '4月15日', calDate: '2026-04-15', tags: ['校招', '互联网', '宣讲会'], hot: false, calColor: 'blue' },
  { id: 'quant-event', title: '私募量化宣讲会', org: '量化基金', date: '4月20日', calDate: '2026-04-20', tags: ['量化', '金融', '实习'], hot: false, calColor: 'purple' },
  { id: 'openclaw-event', title: 'OpenClaw 新 Skills 更新', org: 'OpenClaw', date: '4月3日', calDate: '2026-04-03', tags: ['AI工具', '技能更新'], hot: true, calColor: 'emerald' },
  { id: 'startup-event', title: '创业在清华路演', org: '清华大学', date: '4月25日', calDate: '2026-04-25', tags: ['创业', '路演', '清华'], hot: false, calColor: 'purple' },
];

const aiNewsItems = [
  { text: 'ChatGPT 购物能力更新，支持产品比价与一键购买', time: '今日' },
  { text: 'Gemini 3月产品更新：视频理解与多模态能力全面升级', time: '1天前' },
  { text: 'Anthropic 发布3月 AI 经济指数报告，分析 AI 对劳动力市场影响', time: '3天前' },
];

const aiResearchItems = [
  { text: 'OpenAI 产品商业化动态：ChatGPT 月活突破 5 亿，企业版加速落地', time: '本周一' },
  { text: 'Google Gemini 生态整合更新：深度接入 Workspace 与 Android 平台', time: '本周二' },
  { text: 'Anthropic 研究方向观察：Constitutional AI 框架迭代与安全对齐新进展', time: '本周三' },
];

function CalConfirmSheet({ isOpen, onClose, onConfirm, title }: {
  isOpen: boolean; onClose: () => void; onConfirm: () => void; title: string;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cal-backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 z-[55]"
            onClick={onClose}
          />
          <motion.div
            key="cal-sheet"
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 330, damping: 36 }}
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-[60]"
          >
            <div className="relative rounded-t-[32px] overflow-hidden">
              <div className="absolute inset-0" style={{ background: 'rgba(8,18,12,0.97)', backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)' }} />
              <div className="absolute inset-0 rounded-t-[32px]" style={{ border: '1px solid rgba(255,255,255,0.12)', borderBottom: 'none' }} />
              <div className="absolute top-0 left-10 right-10" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.22) 30%, rgba(255,255,255,0.22) 70%, transparent)' }} />

              <div className="relative px-6 pt-4 pb-10" style={{ fontFamily: FONT }}>
                <div className="flex justify-center mb-6">
                  <div className="w-9 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.18)' }} />
                </div>
                <div className="flex justify-center mb-5">
                  <div className="w-12 h-12 rounded-[18px] flex items-center justify-center" style={{ background: 'rgba(74,222,128,0.12)', border: '1px solid rgba(74,222,128,0.25)' }}>
                    <CalendarDays className="w-5 h-5" style={{ color: GREEN }} />
                  </div>
                </div>
                <p className="text-center mb-1.5" style={{ fontSize: '16px', fontWeight: 500, color: 'rgba(255,255,255,0.92)' }}>{title}</p>
                <p className="text-center mb-8" style={{ fontSize: '13px', lineHeight: 1.65, color: 'rgba(255,255,255,0.50)' }}>加入日历以跟踪该机会</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <motion.button
                    whileTap={{ scale: 0.97 }} onClick={onConfirm}
                    style={{ width: '100%', padding: '14px 0', borderRadius: '16px', background: GREEN, border: 'none', color: GREEN_TEXT, fontSize: '15px', fontFamily: FONT, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 20px rgba(74,222,128,0.28)' }}
                  >确认加入日历</motion.button>
                  <motion.button
                    whileTap={{ scale: 0.97 }} onClick={onClose}
                    style={{ width: '100%', padding: '14px 0', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.45)', fontSize: '15px', fontFamily: FONT, cursor: 'pointer' }}
                  >稍后处理</motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function RadarPage() {
  const { addCalendarItem, isItemInCalendar } = useAppContext();
  const [pendingOpportunity, setPendingOpportunity] = useState<Opportunity | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleAddToCalendar = (opp: Opportunity) => {
    if (isItemInCalendar(opp.id)) return;
    setPendingOpportunity(opp);
  };

  const handleCalConfirm = () => {
    if (!pendingOpportunity) return;
    addCalendarItem({ id: pendingOpportunity.id, title: pendingOpportunity.title, date: pendingOpportunity.calDate, type: 'event', color: pendingOpportunity.calColor });
    setPendingOpportunity(null);
  };

  return (
    <div className="flex flex-col px-5" style={{ fontFamily: FONT, position: 'relative' }}>

      {/* Background beams */}
      <div style={{ position: 'absolute', top: '-40px', left: '-20px', right: '-20px', height: '60%', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(ellipse 100% 50% at 75% -8%, rgba(220,235,230,0.11) 0%, rgba(200,220,215,0.04) 35%, transparent 65%)' }} />
      <div style={{ position: 'absolute', top: '-20px', left: '-20px', right: '-20px', height: '40%', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(ellipse 65% 45% at 15% -5%, rgba(210,230,225,0.06) 0%, transparent 55%)' }} />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Header */}
        <div style={{ marginBottom: '22px', paddingTop: '2px' }}>
          <p style={{ fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.42)', marginBottom: '6px' }}>Career OS</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 500, letterSpacing: '-0.4px', lineHeight: 1.25, color: 'rgba(255,255,255,0.95)' }}>Radar</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingBottom: '3px' }}>
              <div style={{ position: 'relative', width: '6px', height: '6px' }}>
                <motion.div animate={{ scale: [1, 2.2], opacity: [0.6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }} style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN }} />
                <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN }} />
              </div>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}>{opportunities.length} 个机会</span>
            </div>
          </div>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.42)', marginTop: '3px' }}>机会与活动跟踪</p>
        </div>

        {/* Opportunities section label */}
        <p style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.40)', marginBottom: '12px', paddingLeft: '2px' }}>Opportunities</p>

        {/* Horizontal scrollable cards */}
        <div className="relative" style={{ margin: '0 -20px', marginBottom: '28px' }}>
          <div className="absolute left-0 top-0 bottom-0 pointer-events-none z-10" style={{ width: '28px', background: 'linear-gradient(to right, #0f2e1f, transparent)' }} />
          <div className="absolute right-0 top-0 bottom-0 pointer-events-none z-10" style={{ width: '28px', background: 'linear-gradient(to left, #0f2e1f, transparent)' }} />

          <div ref={scrollRef} className="overflow-x-auto" style={{ scrollbarWidth: 'none', paddingLeft: '24px', paddingRight: '24px' }}>
            <div style={{ display: 'flex', gap: '12px', width: 'max-content', paddingTop: '4px', paddingBottom: '8px' }}>
              {opportunities.map((opp, i) => {
                const added = isItemInCalendar(opp.id);
                return (
                  <motion.div
                    key={opp.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.35 }}
                    className="relative overflow-hidden rounded-[22px] flex-shrink-0"
                    style={{ width: '220px' }}
                  >
                    {/* Card glass */}
                    <div className="absolute inset-0 rounded-[22px]" style={{ background: 'rgba(10,24,16,0.80)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }} />
                    <div className="absolute inset-0 rounded-[22px]" style={{ border: `1px solid ${opp.hot ? 'rgba(74,222,128,0.20)' : 'rgba(255,255,255,0.11)'}` }} />
                    <div className="absolute top-0 inset-x-0" style={{ height: '1px', background: `linear-gradient(90deg, transparent, ${opp.hot ? 'rgba(74,222,128,0.35)' : 'rgba(255,255,255,0.18)'} 30%, ${opp.hot ? 'rgba(74,222,128,0.35)' : 'rgba(255,255,255,0.18)'} 70%, transparent)` }} />

                    <div style={{ position: 'relative', padding: '16px 16px 14px' }}>
                      {/* Org + hot */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '10px' }}>
                        <div style={{ position: 'relative', width: '6px', height: '6px', flexShrink: 0 }}>
                          {opp.hot && <motion.div animate={{ scale: [1, 2.2], opacity: [0.6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }} style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN }} />}
                          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: opp.hot ? GREEN : 'rgba(255,255,255,0.22)' }} />
                        </div>
                        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.52)' }}>{opp.org}</span>
                      </div>

                      {/* Title */}
                      <p style={{ fontSize: '14px', fontWeight: 500, lineHeight: 1.35, color: 'rgba(255,255,255,0.90)', marginBottom: '8px' }}>{opp.title}</p>

                      {/* Date */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '10px' }}>
                        <Clock style={{ width: '10px', height: '10px', color: 'rgba(255,255,255,0.30)', flexShrink: 0 }} />
                        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}>{opp.date}</span>
                      </div>

                      {/* Tags */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '14px' }}>
                        {opp.tags.map((tag) => (
                          <span key={tag} style={{ padding: '2px 8px', borderRadius: '100px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', fontSize: '10px', color: 'rgba(255,255,255,0.45)' }}>{tag}</span>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <motion.button whileTap={{ scale: 0.97 }} style={{ width: '100%', padding: '9px 0', borderRadius: '11px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.55)', fontSize: '12px', fontFamily: FONT, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                          查看详情
                          <ArrowRight style={{ width: '11px', height: '11px' }} />
                        </motion.button>

                        {added ? (
                          <motion.button whileTap={{ scale: 0.97 }} style={{ width: '100%', padding: '9px 0', borderRadius: '11px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)', color: 'rgba(255,255,255,0.35)', fontSize: '12px', fontFamily: FONT, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                            <Check style={{ width: '11px', height: '11px' }} />已加入日历
                          </motion.button>
                        ) : (
                          <motion.button whileTap={{ scale: 0.97 }} onClick={() => handleAddToCalendar(opp)} style={{ width: '100%', padding: '9px 0', borderRadius: '11px', background: GREEN, border: 'none', color: GREEN_TEXT, fontSize: '12px', fontFamily: FONT, fontWeight: 600, cursor: 'pointer', boxShadow: '0 3px 12px rgba(74,222,128,0.25)' }}>
                            加入日程
                          </motion.button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Agent Modules label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', paddingLeft: '2px' }}>
          <Bot style={{ width: '12px', height: '12px', color: 'rgba(255,255,255,0.35)' }} />
          <p style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.40)' }}>Agent Modules</p>
        </div>

        {/* Module 1: Daily AI News */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.4 }}
          className="relative overflow-hidden rounded-[22px]" style={{ marginBottom: '12px' }}
        >
          <div className="absolute inset-0 rounded-[22px]" style={{ background: 'rgba(255,255,255,0.055)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }} />
          <div className="absolute inset-0 rounded-[22px]" style={{ border: '1px solid rgba(255,255,255,0.11)' }} />
          <div className="absolute top-0 inset-x-0" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18) 30%, rgba(255,255,255,0.18) 70%, transparent)' }} />

          <div style={{ position: 'relative', padding: '18px 18px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <div style={{ position: 'relative', width: '6px', height: '6px' }}>
                    <motion.div animate={{ scale: [1, 2.2], opacity: [0.6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }} style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN }} />
                    <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: GREEN }} />
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: 500, color: 'rgba(255,255,255,0.88)' }}>每日 AI 资讯更新</span>
                </div>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.42)', paddingLeft: '14px' }}>自动聚合 AI 领域公开动态</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
                <RefreshCw style={{ width: '11px', height: '11px', color: 'rgba(255,255,255,0.28)' }} />
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.30)' }}>今日</span>
              </div>
            </div>

            {/* Nested content area */}
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)', padding: '12px 14px', marginBottom: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {aiNewsItems.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(74,222,128,0.55)', marginTop: '5px', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '12px', lineHeight: 1.55, color: 'rgba(255,255,255,0.70)' }}>{item.text}</p>
                    <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.30)', marginTop: '2px' }}>{item.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <motion.button whileTap={{ scale: 0.97 }} style={{ width: '100%', padding: '10px 0', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)', color: 'rgba(255,255,255,0.52)', fontSize: '13px', fontFamily: FONT, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
              查看详情
              <ArrowRight style={{ width: '12px', height: '12px' }} />
            </motion.button>
          </div>
        </motion.div>

        {/* Module 2: Weekly AI Research */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14, duration: 0.4 }}
          className="relative overflow-hidden rounded-[22px]"
        >
          <div className="absolute inset-0 rounded-[22px]" style={{ background: 'rgba(255,255,255,0.055)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }} />
          <div className="absolute inset-0 rounded-[22px]" style={{ border: '1px solid rgba(255,255,255,0.11)' }} />
          <div className="absolute top-0 inset-x-0" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18) 30%, rgba(255,255,255,0.18) 70%, transparent)' }} />

          <div style={{ position: 'relative', padding: '18px 18px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(192,132,252,0.80)', flexShrink: 0 }} />
                  <span style={{ fontSize: '14px', fontWeight: 500, color: 'rgba(255,255,255,0.88)' }}>每周 AI 产品 / 公司调研</span>
                </div>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.42)', paddingLeft: '14px' }}>重点追踪 AI 头部公司动态</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
                <RefreshCw style={{ width: '11px', height: '11px', color: 'rgba(255,255,255,0.28)' }} />
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.30)' }}>本周</span>
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)', padding: '12px 14px', marginBottom: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {aiResearchItems.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(192,132,252,0.50)', marginTop: '5px', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '12px', lineHeight: 1.55, color: 'rgba(255,255,255,0.70)' }}>{item.text}</p>
                    <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.30)', marginTop: '2px' }}>{item.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <motion.button whileTap={{ scale: 0.97 }} style={{ width: '100%', padding: '10px 0', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)', color: 'rgba(255,255,255,0.52)', fontSize: '13px', fontFamily: FONT, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
              查看详情
              <ArrowRight style={{ width: '12px', height: '12px' }} />
            </motion.button>
          </div>
        </motion.div>

      </div>

      <CalConfirmSheet
        isOpen={!!pendingOpportunity}
        onClose={() => setPendingOpportunity(null)}
        onConfirm={handleCalConfirm}
        title={pendingOpportunity?.title ?? ''}
      />
    </div>
  );
}
