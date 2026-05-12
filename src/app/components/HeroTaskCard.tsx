import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';

interface HeroTaskCardProps {
  isPressed: boolean;
  onPress: () => void;
}

export function HeroTaskCard({ isPressed, onPress }: HeroTaskCardProps) {
  return (
    <motion.div
      className="relative mx-4 rounded-[32px] overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        scale: isPressed ? 0.98 : 1
      }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Glass background with stronger contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80 backdrop-blur-xl" />
      
      {/* Subtle edge highlight */}
      <div className="absolute inset-0 rounded-[32px] border border-white/10" />
      
      {/* Content */}
      <div className="relative px-8 py-10">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-white/60 text-sm tracking-wide">进行中</span>
        </div>
        
        {/* Main task title */}
        <h1 className="text-white mb-4 leading-tight tracking-tight">
          完成高级机器学习毕业项目
        </h1>
        
        {/* Strategic question */}
        <p className="text-white/70 text-lg mb-6 leading-relaxed">
          如何在最终项目质量和即将到来的面试准备之间取得平衡？
        </p>
        
        {/* Meta info */}
        <div className="flex items-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-white/40" />
            <span className="text-white/50 text-sm">12天后截止</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-[68%] bg-gradient-to-r from-emerald-400 to-emerald-300 rounded-full" />
            </div>
            <span className="text-white/50 text-sm">68%</span>
          </div>
        </div>
        
        {/* Action buttons */}
        <div className="flex gap-3">
          <motion.button
            onClick={onPress}
            whileTap={{ scale: 0.97 }}
            className="flex-1 bg-white text-[#0f2e1f] px-6 py-4 rounded-2xl font-medium flex items-center justify-center gap-2 transition-all hover:bg-white/95"
          >
            开始执行
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="px-6 py-4 rounded-2xl border border-white/20 text-white/80 font-medium transition-all hover:bg-white/5"
          >
            查看计划
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}