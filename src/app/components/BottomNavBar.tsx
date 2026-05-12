import { motion } from 'motion/react';
import { Home, Radar, Play, Brain, CalendarDays } from 'lucide-react';

const tabs = [
  { id: 'home',     label: 'Home',     icon: Home,        path: '/' },
  { id: 'radar',    label: 'Radar',    icon: Radar,       path: '/radar' },
  { id: 'execute',  label: 'Execute',  icon: Play,        path: '/execute' },
  { id: 'skills',   label: 'Skills',   icon: Brain,       path: '/skill' },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays, path: '/calendar' },
];

const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif";
const GREEN  = '#4ADE80';

interface BottomNavBarProps {
  activeTab: string;
  onTabChange: (path: string) => void;
}

export function BottomNavBar({ activeTab, onTabChange }: BottomNavBarProps) {
  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50"
      style={{ padding: '0 16px 14px' }}
    >
      <div className="relative rounded-[22px] overflow-hidden">

        {/* 深色磨砂玻璃底层 */}
        <div
          className="absolute inset-0"
          style={{
            background: 'rgba(7,13,9,0.93)',
            backdropFilter: 'blur(32px) saturate(180%)',
            WebkitBackdropFilter: 'blur(32px) saturate(180%)',
          }}
        />

        {/* 外边框 */}
        <div
          className="absolute inset-0 rounded-[22px]"
          style={{ border: '1px solid rgba(255,255,255,0.12)' }}
        />

        {/* 顶部高光线 */}
        <div
          className="absolute top-0 inset-x-0"
          style={{
            height: '1px',
            background:
              'linear-gradient(90deg, transparent 5%, rgba(255,255,255,0.18) 30%, rgba(255,255,255,0.18) 70%, transparent 95%)',
          }}
        />

        {/* Tab 列表 */}
        <div
          className="relative flex items-center justify-around"
          style={{ padding: '10px 4px 10px' }}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.path;
            const Icon = tab.icon;

            return (
              <motion.button
                key={tab.id}
                onClick={() => onTabChange(tab.path)}
                whileTap={{ scale: 0.86 }}
                className="flex flex-col items-center relative"
                style={{
                  gap: '4px',
                  padding: '8px 12px',
                  borderRadius: '14px',
                  minWidth: '52px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                {/* 激活态背景高亮 */}
                {isActive && (
                  <motion.div
                    layoutId="activeTabBg"
                    className="absolute inset-0 rounded-[14px]"
                    style={{ background: 'rgba(255,255,255,0.10)' }}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}

                {/* 图标 */}
                <Icon
                  style={{
                    width: '22px',
                    height: '22px',
                    position: 'relative',
                    zIndex: 1,
                    color: isActive ? GREEN : 'rgba(255,255,255,0.35)',
                    transition: 'color 0.2s',
                    // 激活图标加轻微绿色光晕
                    filter: isActive ? `drop-shadow(0 0 5px ${GREEN}55)` : 'none',
                  }}
                />

                {/* 标签文字 */}
                <span
                  style={{
                    fontFamily: FONT,
                    fontSize: '10px',
                    letterSpacing: '0.01em',
                    position: 'relative',
                    zIndex: 1,
                    color: isActive ? GREEN : 'rgba(255,255,255,0.28)',
                    transition: 'color 0.2s',
                    fontWeight: isActive ? 500 : 400,
                  }}
                >
                  {tab.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
