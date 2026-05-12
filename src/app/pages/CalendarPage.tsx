import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import type { CalendarItem } from '../context/AppContext';

const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif";
const GREEN = '#4ADE80';

const YEAR = 2026;
const MONTH = 4;
const FIRST_DAY_OFFSET = 2;
const DAYS_IN_MONTH = 30;
const WEEK_LABELS = ['一', '二', '三', '四', '五', '六', '日'];
const MONTH_LABEL = '2026年4月';

function buildGrid(): (number | null)[] {
  const total = Math.ceil((FIRST_DAY_OFFSET + DAYS_IN_MONTH) / 7) * 7;
  return Array.from({ length: total }, (_, i) => {
    const day = i - FIRST_DAY_OFFSET + 1;
    return day >= 1 && day <= DAYS_IN_MONTH ? day : null;
  });
}

function dateStr(day: number) {
  return `${YEAR}-${String(MONTH).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

// Color accent values for each item type
const COLOR_ACCENT: Record<CalendarItem['color'], { bar: string; dot: string; text: string; bg: string }> = {
  emerald: { bar: GREEN, dot: GREEN, text: 'rgba(110,231,183,0.90)', bg: 'rgba(74,222,128,0.10)' },
  blue:    { bar: 'rgba(96,165,250,0.90)', dot: 'rgba(96,165,250,0.90)', text: 'rgba(147,197,253,0.90)', bg: 'rgba(96,165,250,0.10)' },
  purple:  { bar: 'rgba(192,132,252,0.90)', dot: 'rgba(192,132,252,0.90)', text: 'rgba(216,180,254,0.90)', bg: 'rgba(192,132,252,0.10)' },
  orange:  { bar: 'rgba(251,146,60,0.90)', dot: 'rgba(251,146,60,0.90)', text: 'rgba(253,186,116,0.90)', bg: 'rgba(251,146,60,0.10)' },
};

function typeLabel(type: CalendarItem['type']) {
  switch (type) {
    case 'task': return '任务';
    case 'event': return '活动';
    case 'deadline': return '截止';
    default: return '';
  }
}

export function CalendarPage() {
  const { calendarItems } = useAppContext();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const grid = buildGrid();

  const itemsByDay: Record<number, CalendarItem[]> = {};
  calendarItems.forEach((item) => {
    const parts = item.date.split('-');
    if (parseInt(parts[0]) === YEAR && parseInt(parts[1]) === MONTH) {
      const day = parseInt(parts[2]);
      if (!itemsByDay[day]) itemsByDay[day] = [];
      itemsByDay[day].push(item);
    }
  });

  const displayItems =
    selectedDay !== null
      ? itemsByDay[selectedDay] ?? []
      : [...calendarItems].sort((a, b) => a.date.localeCompare(b.date));

  const totalItems = calendarItems.length;

  return (
    <div className="flex flex-col px-5" style={{ fontFamily: FONT, position: 'relative' }}>

      {/* Background beams */}
      <div style={{ position: 'absolute', top: '-40px', left: '-20px', right: '-20px', height: '55%', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(ellipse 95% 48% at 72% -8%, rgba(220,235,230,0.11) 0%, rgba(200,220,215,0.04) 34%, transparent 63%)' }} />
      <div style={{ position: 'absolute', top: '-20px', left: '-20px', right: '-20px', height: '36%', pointerEvents: 'none', zIndex: 0, background: 'radial-gradient(ellipse 62% 44% at 16% -5%, rgba(210,230,225,0.06) 0%, transparent 55%)' }} />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Header */}
        <div style={{ marginBottom: '22px', paddingTop: '2px' }}>
          <p style={{ fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.42)', marginBottom: '6px' }}>Career OS</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 500, letterSpacing: '-0.4px', lineHeight: 1.25, color: 'rgba(255,255,255,0.95)' }}>Calendar</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingBottom: '3px' }}>
              <CalendarDays style={{ width: '13px', height: '13px', color: 'rgba(255,255,255,0.38)' }} />
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.42)' }}>{MONTH_LABEL}</span>
            </div>
          </div>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.42)', marginTop: '3px' }}>
            {totalItems > 0 ? `${totalItems} 项已加入日程` : '暂无已加入的日程'}
          </p>
        </div>

        {/* ── Calendar card ────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          className="relative overflow-hidden rounded-[26px]"
          style={{ marginBottom: '20px' }}
        >
          <div className="absolute inset-0 rounded-[26px]" style={{ background: 'rgba(10,24,16,0.80)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }} />
          <div className="absolute inset-0 rounded-[26px]" style={{ border: '1px solid rgba(255,255,255,0.13)' }} />
          <div className="absolute top-0 inset-x-0" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.28) 25%, rgba(255,255,255,0.28) 75%, transparent)' }} />
          <div className="absolute top-0 inset-x-0 rounded-t-[26px]" style={{ height: '30%', background: 'linear-gradient(180deg, rgba(255,255,255,0.028) 0%, transparent 100%)' }} />

          <div style={{ position: 'relative', padding: '18px 16px 16px' }}>
            {/* Month nav */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <motion.button whileTap={{ scale: 0.9 }} style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <ChevronLeft style={{ width: '14px', height: '14px', color: 'rgba(255,255,255,0.50)' }} />
              </motion.button>
              <p style={{ fontSize: '14px', fontWeight: 500, color: 'rgba(255,255,255,0.85)' }}>{MONTH_LABEL}</p>
              <motion.button whileTap={{ scale: 0.9 }} style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <ChevronRight style={{ width: '14px', height: '14px', color: 'rgba(255,255,255,0.50)' }} />
              </motion.button>
            </div>

            {/* Week header */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '6px' }}>
              {WEEK_LABELS.map((label) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'center' }}>
                  <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.02em' }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Day grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', rowGap: '2px' }}>
              {grid.map((day, idx) => {
                if (day === null) return <div key={`empty-${idx}`} style={{ height: '38px' }} />;
                const items = itemsByDay[day] ?? [];
                const hasItems = items.length > 0;
                const isSelected = selectedDay === day;

                return (
                  <motion.button
                    key={day}
                    whileTap={{ scale: 0.88 }}
                    onClick={() => setSelectedDay(isSelected ? null : day)}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', height: '38px', position: 'relative', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="calSelected"
                        style={{ position: 'absolute', top: '1px', width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(74,222,128,0.18)', border: '1px solid rgba(74,222,128,0.30)' }}
                      />
                    )}
                    <span style={{
                      position: 'relative', zIndex: 1,
                      fontSize: '12px',
                      lineHeight: '32px',
                      color: isSelected ? GREEN : hasItems ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.35)',
                      fontWeight: isSelected ? 600 : 400,
                      transition: 'color 0.15s',
                    }}>
                      {day}
                    </span>
                    {hasItems && (
                      <div style={{ display: 'flex', gap: '2px', marginTop: '1px', position: 'relative', zIndex: 1 }}>
                        {items.slice(0, 3).map((item, i) => (
                          <div key={i} style={{ width: '4px', height: '4px', borderRadius: '50%', background: COLOR_ACCENT[item.color].dot }} />
                        ))}
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* ── Event list ───────────────────────────────────── */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', paddingLeft: '2px' }}>
          <p style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)' }}>
            {selectedDay !== null ? `4月${selectedDay}日` : '全部日程'}
          </p>
          {selectedDay !== null && (
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => setSelectedDay(null)} style={{ fontSize: '11px', color: 'rgba(255,255,255,0.38)', background: 'none', border: 'none', cursor: 'pointer' }}>
              查看全部
            </motion.button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {displayItems.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '36px', paddingBottom: '24px', textAlign: 'center' }}
            >
              <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                <CalendarDays style={{ width: '18px', height: '18px', color: 'rgba(255,255,255,0.22)' }} />
              </div>
              {selectedDay !== null ? (
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.40)' }}>这一天暂无日程</p>
              ) : (
                <>
                  <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)', marginBottom: '6px' }}>暂无已加入的日程</p>
                  <p style={{ fontSize: '12px', lineHeight: 1.65, color: 'rgba(255,255,255,0.28)' }}>
                    在 Home、Radar 或 Skills 页面<br />点击"加入日程"后事项将出现在这里
                  </p>
                </>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              {displayItems.map((item, i) => {
                const dayNum = parseInt(item.date.split('-')[2]);
                const accent = COLOR_ACCENT[item.color];
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="relative overflow-hidden rounded-[18px]"
                  >
                    <div className="absolute inset-0 rounded-[18px]" style={{ background: 'rgba(255,255,255,0.055)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }} />
                    {/* Left color accent bar */}
                    <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '3px', background: `linear-gradient(to bottom, ${accent.bar}, ${accent.bar.replace('0.90', '0.35')})`, borderRadius: '3px 0 0 3px' }} />
                    <div className="absolute inset-0 rounded-[18px]" style={{ border: '1px solid rgba(255,255,255,0.09)' }} />

                    <div style={{ position: 'relative', padding: '12px 14px 12px 18px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {/* Date block */}
                      <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: accent.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <span style={{ fontSize: '9px', color: accent.text, opacity: 0.75, lineHeight: 1 }}>4月</span>
                        <span style={{ fontSize: '16px', fontWeight: 600, color: accent.text, lineHeight: 1.2 }}>{dayNum}</span>
                      </div>

                      {/* Info */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: '14px', fontWeight: 500, color: 'rgba(255,255,255,0.88)', lineHeight: 1.3, marginBottom: '4px' }}>{item.title}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '11px', color: accent.text, opacity: 0.75 }}>{typeLabel(item.type)}</span>
                          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.22)' }}>·</span>
                          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.38)' }}>4月{dayNum}日</span>
                        </div>
                      </div>

                      {/* Accent dot */}
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: accent.dot, flexShrink: 0 }} />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
