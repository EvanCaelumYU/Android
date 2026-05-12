import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif";
const GREEN = '#4ADE80';
const GREEN_TEXT = '#0a1c10';

interface AgentConfirmSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  projectTitle?: string;
  description?: string;
  confirmLabel?: string;
}

export function AgentConfirmSheet({
  isOpen,
  onClose,
  onConfirm,
  projectTitle,
  description = '识别到 agent 可代执行，是否交由 agent 代执行？',
  confirmLabel = '同意并交由 agent 执行',
}: AgentConfirmSheetProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="acs-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-black/60 z-[55]"
            onClick={onClose}
          />
          <motion.div
            key="acs-sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 330, damping: 36, mass: 0.8 }}
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-[60]"
          >
            <div className="relative rounded-t-[32px] overflow-hidden">
              {/* Dark frosted background */}
              <div className="absolute inset-0" style={{
                background: 'rgba(8,18,12,0.97)',
                backdropFilter: 'blur(32px)',
                WebkitBackdropFilter: 'blur(32px)',
              }} />
              <div className="absolute inset-0 rounded-t-[32px]" style={{
                border: '1px solid rgba(255,255,255,0.12)',
                borderBottom: 'none',
              }} />
              <div className="absolute top-0 left-10 right-10" style={{
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.22) 30%, rgba(255,255,255,0.22) 70%, transparent)',
              }} />

              <div className="relative px-6 pt-4 pb-10" style={{ fontFamily: FONT }}>
                {/* Drag handle */}
                <div className="flex justify-center mb-6">
                  <div className="w-9 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.18)' }} />
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-5">
                  <div className="w-12 h-12 rounded-[18px] flex items-center justify-center" style={{
                    background: 'rgba(74,222,128,0.12)',
                    border: '1px solid rgba(74,222,128,0.25)',
                  }}>
                    <Sparkles className="w-5 h-5" style={{ color: GREEN }} />
                  </div>
                </div>

                {projectTitle && (
                  <p className="text-center mb-1.5" style={{
                    fontSize: '16px', fontWeight: 500,
                    color: 'rgba(255,255,255,0.92)',
                  }}>
                    {projectTitle}
                  </p>
                )}

                <p className="text-center mb-8 px-2" style={{
                  fontSize: '13px', lineHeight: 1.65,
                  color: 'rgba(255,255,255,0.50)',
                }}>
                  {description}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {/* Confirm — solid green */}
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={onConfirm}
                    style={{
                      width: '100%', padding: '14px 0',
                      borderRadius: '16px',
                      background: GREEN,
                      border: 'none',
                      color: GREEN_TEXT,
                      fontSize: '15px', fontFamily: FONT, fontWeight: 600,
                      cursor: 'pointer',
                      boxShadow: '0 4px 20px rgba(74,222,128,0.28)',
                    }}
                  >
                    {confirmLabel}
                  </motion.button>

                  {/* Cancel */}
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={onClose}
                    style={{
                      width: '100%', padding: '14px 0',
                      borderRadius: '16px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      color: 'rgba(255,255,255,0.45)',
                      fontSize: '15px', fontFamily: FONT, fontWeight: 400,
                      cursor: 'pointer',
                    }}
                  >
                    稍后处理
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
