import { motion } from 'motion/react';
import { User, Settings, ChevronRight, Award, BookOpen, Briefcase, Calendar } from 'lucide-react';

const stats = [
  { label: '完成任务', value: '147', icon: BookOpen },
  { label: '连续天数', value: '23天', icon: Calendar },
  { label: '技能数', value: '12', icon: Award },
];

const menuItems = [
  { label: '职业时间线', icon: Briefcase },
  { label: '成就', icon: Award },
  { label: '保存的策略', icon: BookOpen },
  { label: '设置', icon: Settings },
];

export function ProfilePage() {
  return (
    <div className="flex flex-col gap-5 px-4">
      {/* Profile header */}
      <div className="flex flex-col items-center pt-4 pb-2">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400/20 to-emerald-600/10 flex items-center justify-center border-2 border-emerald-400/20 mb-4">
          <User className="w-8 h-8 text-emerald-300/70" />
        </div>
        <h2 className="text-white tracking-tight mb-1">陈宇轩</h2>
        <p className="text-white/40 text-sm">ML工程师 · 2026届</p>
      </div>

      {/* Stats row */}
      <div className="flex gap-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="flex-1 rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-b from-white/6 to-white/3 backdrop-blur-xl" />
              <div className="absolute inset-0 rounded-2xl border border-white/10" />
              <div className="relative p-4 text-center">
                <Icon className="w-4 h-4 text-emerald-400/50 mx-auto mb-2" />
                <p className="text-white text-lg">{stat.value}</p>
                <p className="text-white/30 text-xs mt-0.5">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Career summary card */}
      <div className="rounded-[24px] overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80 backdrop-blur-xl" />
        <div className="absolute inset-0 rounded-[24px] border border-white/10" />
        <div className="relative p-5">
          <p className="text-white/40 text-xs uppercase tracking-wide mb-3">职业方向</p>
          <p className="text-white/80 text-sm leading-relaxed mb-3">
            从学术ML研究转向工业工程岗位，专注于应用型NLP和可扩展系统。
          </p>
          <div className="flex gap-2 flex-wrap">
            {['ML工程', 'NLP', '应用研究'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full bg-emerald-400/8 text-emerald-300/70 text-xs border border-emerald-400/10"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Menu items */}
      <div className="flex flex-col gap-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              whileTap={{ scale: 0.98 }}
              className="rounded-2xl overflow-hidden relative cursor-pointer"
            >
              <div className="absolute inset-0 bg-white/4 backdrop-blur-xl" />
              <div className="absolute inset-0 rounded-2xl border border-white/6" />
              <div className="relative flex items-center gap-3 p-4">
                <Icon className="w-4.5 h-4.5 text-white/30" />
                <span className="text-white/70 text-sm flex-1">{item.label}</span>
                <ChevronRight className="w-4 h-4 text-white/15" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}