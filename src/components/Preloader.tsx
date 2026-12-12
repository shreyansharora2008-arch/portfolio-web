import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { useReducedMotion } from '../utils/useReducedMotion';

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let dismissed = false;
    const finish = () => {
      if (dismissed) return;
      dismissed = true;
      setVisible(false);
    };

    const minTimer = window.setTimeout(finish, reducedMotion ? 150 : 750);

    if (document.readyState === 'complete') {
      // Let minTimer run cleanly
    } else {
      window.addEventListener('load', () => {
        window.setTimeout(finish, reducedMotion ? 100 : 320);
      });
    }

    const fallbackTimer = window.setTimeout(finish, 1800);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Loading ARIA Portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#4A1726] text-[#F5E9DA]"
        >
          {/* Decorative gold border frame */}
          <div className="pointer-events-none absolute inset-4 border border-[#C49A58]/30 sm:inset-8" />
          <div className="pointer-events-none absolute inset-6 border border-[#C49A58]/15 sm:inset-10" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative flex flex-col items-center text-center"
          >
            {/* Animated Miniature Book Emblem */}
            <div className="relative mb-5 flex h-16 w-24 items-center justify-center">
              <div className="h-12 w-9 rounded-l-sm border border-[#C49A58]/80 bg-[#651F32] shadow-inner" />
              <div className="h-12 w-[3px] bg-[#C49A58]" />
              <motion.div
                animate={reducedMotion ? undefined : { rotateY: [0, -145, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: 'left center' }}
                className="h-12 w-9 rounded-r-sm border border-[#C49A58]/80 bg-[#F5E9DA]/95 shadow"
              />
            </div>

            <div className="flex items-start gap-1">
              <span className="font-script text-5xl text-[#F5E9DA] sm:text-6xl">
                {portfolioData.brand.scriptName}
              </span>
              <span className="mt-2 text-base text-[#C49A58]">✦</span>
            </div>
            <p className="mt-1 font-sans-clean text-[10px] tracking-[0.34em] text-[#D9A5A5] uppercase">
              {portfolioData.brand.subtitle}
            </p>
            <p className="mt-4 font-editorial text-sm italic text-[#F0D4D0]/80">
              {portfolioData.brand.tagline}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
