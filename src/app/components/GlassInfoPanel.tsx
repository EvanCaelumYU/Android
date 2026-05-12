import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ChevronDown } from 'lucide-react';

interface GlassInfoPanelProps {
  isExpanded: boolean;
  onToggle: () => void;
}

export function GlassInfoPanel({ isExpanded, onToggle }: GlassInfoPanelProps) {
  return (
    <motion.div
      className="relative mx-4 rounded-3xl overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Refined frosted glass background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/8 to-white/4 backdrop-blur-2xl" />
      
      {/* Thin highlight border */}
      <div className="absolute inset-0 rounded-3xl border border-white/15" />
      
      {/* Subtle shadow for depth */}
      <div className="absolute inset-0 rounded-3xl shadow-2xl shadow-black/40" />
      
      {/* Content */}
      <motion.div 
        className="relative px-6 py-5 cursor-pointer"
        onClick={onToggle}
        whileTap={{ scale: 0.98 }}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-300/80" />
            <span className="text-white/50 text-sm tracking-wide uppercase">AI 策略</span>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-4 h-4 text-white/40" />
          </motion.div>
        </div>
        
        {/* Summary */}
        <p className="text-white/90 text-base leading-relaxed mb-1">
          专注于首先完成核心ML模型，然后将文档撰写与面试准备并行进行。
        </p>
        
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mt-4 pt-4 border-t border-white/10">
                <h4 className="text-white/60 text-sm mb-2 uppercase tracking-wide">下一步行动</h4>
                <ul className="space-y-2">
                  <li className="text-white/80 text-sm flex items-start gap-2">
                    <span className="text-emerald-300/60 mt-1">•</span>
                    <span>3月28日前完成模型训练</span>
                  </li>
                  <li className="text-white/80 text-sm flex items-start gap-2">
                    <span className="text-emerald-300/60 mt-1">•</span>
                    <span>安排4月1-3日的2场模拟面试</span>
                  </li>
                  <li className="text-white/80 text-sm flex items-start gap-2">
                    <span className="text-emerald-300/60 mt-1">•</span>
                    <span>每天分配30分钟复习系统设计</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}