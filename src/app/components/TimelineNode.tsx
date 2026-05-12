import { motion } from 'motion/react';

interface TimelineNodeProps {
  title: string;
  date: string;
  isSelected: boolean;
  isPast: boolean;
  onClick: () => void;
}

export function TimelineNode({ title, date, isSelected, isPast, onClick }: TimelineNodeProps) {
  return (
    <motion.div
      className="flex flex-col items-center min-w-[140px] cursor-pointer"
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
    >
      {/* Node circle */}
      <motion.div
        className={`w-4 h-4 rounded-full border-2 transition-all ${
          isSelected
            ? 'border-white bg-white shadow-lg shadow-white/40'
            : isPast
            ? 'border-white/60 bg-white/60'
            : 'border-white/40 bg-transparent'
        }`}
        animate={{
          scale: isSelected ? 1.2 : 1,
          opacity: isSelected ? 1 : isPast ? 0.7 : 0.5,
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Label */}
      <motion.div
        className="mt-3 text-center"
        animate={{
          opacity: isSelected ? 1 : 0.6,
        }}
      >
        <p className={`text-sm mb-1 ${isSelected ? 'text-white' : 'text-white/70'}`}>
          {title}
        </p>
        <p className="text-xs text-white/40">{date}</p>
      </motion.div>
    </motion.div>
  );
}
