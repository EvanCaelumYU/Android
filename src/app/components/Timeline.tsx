import { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TimelineNode } from './TimelineNode';

interface TimelineProps {
  selectedNodeId: number | null;
  onNodeSelect: (id: number) => void;
}

const milestones = [
  { id: 0, title: 'ML毕业项目', date: '4月12日', isPast: false },
  { id: 1, title: '期末考试', date: '5月8日', isPast: false },
  { id: 2, title: '毕业典礼', date: '5月15日', isPast: false },
  { id: 3, title: '实习开始', date: '6月1日', isPast: false },
  { id: 4, title: '中期评审', date: '7月15日', isPast: false },
  { id: 5, title: '全职Offer', date: '8月20日', isPast: false },
];

export function Timeline({ selectedNodeId, onNodeSelect }: TimelineProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(true);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftFade(scrollLeft > 20);
      setShowRightFade(scrollLeft < scrollWidth - clientWidth - 20);
    }
  };

  useEffect(() => {
    handleScroll();
  }, []);

  return (
    <motion.div
      className="relative pb-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Section title */}
      <div className="px-4 mb-6">
        <h3 className="text-white/60 text-sm tracking-wide uppercase">关键里程碑</h3>
      </div>

      {/* Timeline container with fade edges */}
      <div className="relative">
        {/* Left fade */}
        {showLeftFade && (
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#0f2e1f] to-transparent z-10 pointer-events-none" />
        )}
        
        {/* Right fade */}
        {showRightFade && (
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#0f2e1f] to-transparent z-10 pointer-events-none" />
        )}

        {/* Scrollable timeline */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="overflow-x-auto overflow-y-hidden scrollbar-hide px-4"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <div className="relative flex items-start gap-8 pb-4">
            {/* Timeline line */}
            <div className="absolute top-2 left-0 right-0 h-[2px] bg-white/20" 
              style={{ 
                transform: 'translateY(-50%)',
                marginLeft: '70px',
                marginRight: '70px'
              }} 
            />
            
            {/* Nodes */}
            {milestones.map((milestone) => (
              <TimelineNode
                key={milestone.id}
                title={milestone.title}
                date={milestone.date}
                isSelected={selectedNodeId === milestone.id}
                isPast={milestone.isPast}
                onClick={() => onNodeSelect(milestone.id)}
              />
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </motion.div>
  );
}