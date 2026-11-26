import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { isReducedMotionPreferred, soundFX } from '../utils/sound';

export default function Celebration({
  show,
  title = 'YAY! YOU CREATED A MASTERPIECE!',
  subtitle = 'Your magical artwork has been saved safely to My Art Gallery.',
  onClose,
}) {
  useEffect(() => {
    if (!show) return;
    soundFX.celebrate();

    if (!isReducedMotionPreferred()) {
      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#8457FF', '#FF75B5', '#FFD84D', '#60C9FF', '#71E6B5', '#FF9857'],
        });
      } catch {
        // ignore if canvas-confetti fails in headless environments
      }
    }

    const timer = setTimeout(() => {
      if (onClose) onClose();
    }, 3400);
    return () => clearTimeout(timer);
  }, [show, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#34304B]/45 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.7, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full bg-white border-4 border-[#34304B] rounded-[36px] p-8 text-center shadow-[0_14px_0_rgba(52,48,75,0.25)]"
          >
            <div className="mx-auto w-20 h-20 rounded-full bg-[#FFD84D] border-4 border-[#34304B] flex items-center justify-center mb-4 animate-bounce">
              <Sparkles className="w-10 h-10 text-[#8457FF]" />
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#8457FF] leading-tight">
              {title}
            </h2>
            <p className="mt-3 text-base font-bold text-[#34304B]">{subtitle}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-[#71E6B5] border-3 border-[#34304B] font-display font-bold text-lg text-[#34304B] btn-cartoon cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              Awesome!
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
