import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const CHAPTERS = [
  { id: 'home', label: 'Cover' },
  { id: 'about', label: 'Ch. 01 · About' },
  { id: 'journey', label: 'Ch. 02 · Journey' },
  { id: 'projects', label: 'Ch. 03 · Projects' },
  { id: 'skills', label: 'Ch. 04 · Skills' },
  { id: 'experience', label: 'Ch. 05 · Experience' },
  { id: 'beyond', label: 'Ch. 06 · Beyond' },
  { id: 'contact', label: 'Ch. 07 · Connect' },
];

export function BookmarkProgress() {
  const [progress, setProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(CHAPTERS[0]);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);

      let current = CHAPTERS[0];
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = ch;
          }
        }
      }
      setActiveChapter(current);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Reading progress bookmark"
      className="pointer-events-none fixed right-3 top-24 z-40 hidden flex-col items-center lg:flex"
    >
      {/* Silk Bookmark Ribbon */}
      <div className="pointer-events-auto relative flex flex-col items-center">
        <div
          className="relative w-7 overflow-hidden rounded-t-sm border-x border-t border-[#C49A58]/50 bg-[#4A1726] shadow-lg transition-[height] duration-150"
          style={{
            height: `${Math.round(52 + progress * 92)}px`,
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 88%, 0 100%)',
          }}
        >
          <div
            className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#C49A58]/40 to-transparent"
            style={{ height: `${Math.round(progress * 100)}%` }}
          />
          <span className="mt-2 block text-center text-[9px] font-medium tracking-[0.2em] text-[#F5E9DA]/90">
            {Math.round(progress * 100)}%
          </span>
        </div>

        {/* Active Chapter Pill */}
        <div className="mt-2 rounded-full border border-[#C49A58]/40 bg-[#FAF3EA]/90 px-2.5 py-1 text-[10px] font-medium tracking-wider text-[#4A1726] shadow-sm backdrop-blur-sm">
          {activeChapter.label}
        </div>

        {progress > 0.14 && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Return to book cover"
            className="mt-2 flex h-7 w-7 items-center justify-center rounded-full border border-[#C49A58]/60 bg-[#FAF3EA]/95 text-[#4A1726] shadow transition hover:bg-[#4A1726] hover:text-[#F5E9DA]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </aside>
  );
}
