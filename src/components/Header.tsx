import { useEffect, useState } from 'react';
import { Menu, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { cn } from '../utils/cn';

export function Header() {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = portfolioData.navigation.map((item) => item.id);
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.35) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -84;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Cream Vintage Paper Header Band matching reference */}
      <div
        className={cn(
          'relative transition-all duration-300',
          scrolled ? 'bg-[#F5E9DA]/95 backdrop-blur-md shadow-md' : 'bg-[#F5E9DA]/92'
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-8 sm:py-3">
          {/* Left: ARIA Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            className="group flex flex-col leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A1726]"
          >
            <span className="flex items-start gap-1">
              <span className="font-script text-3xl text-[#4A1726] transition-colors group-hover:text-[#651F32] sm:text-4xl">
                {portfolioData.brand.scriptName}
              </span>
              <span className="mt-1 text-xs text-[#651F32]" aria-hidden="true">
                ✦
              </span>
            </span>
            <span className="-mt-1 font-sans-clean text-[8.5px] font-medium tracking-[0.26em] text-[#38221E]/85 uppercase sm:text-[9px]">
              {portfolioData.brand.subtitle}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {portfolioData.navigation.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  className={cn(
                    'relative py-1 font-editorial text-lg font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A1726]',
                    isActive ? 'text-[#4A1726]' : 'text-[#38221E]/80 hover:text-[#4A1726]'
                  )}
                >
                  {item.label}
                  {/* Hand-drawn dusty rose/burgundy underline on active item */}
                  {isActive && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 80 8"
                      className="absolute -bottom-1 left-0 h-2 w-full overflow-visible"
                    >
                      <path
                        d="M2 5.5 Q 24 1.5, 42 4.8 T 78 3.5"
                        fill="none"
                        stroke="#A85D6E"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Pill + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <MagneticButton
              onClick={() => navigateTo('contact')}
              ariaLabel="Jump to Let's Connect section"
              className="hidden items-center gap-2 rounded-full bg-[#4A1726] px-5 py-2 font-sans-clean text-xs font-medium tracking-wide text-[#F5E9DA] shadow-md transition-colors hover:bg-[#651F32] sm:inline-flex"
            >
              <Send className="h-3.5 w-3.5 text-[#D9A5A5]" />
              <span>Let&apos;s Connect</span>
              <span aria-hidden="true">→</span>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#4A1726]/20 bg-[#FAF3EA] text-[#4A1726] shadow-sm transition hover:bg-[#4A1726] hover:text-[#F5E9DA] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Subtle Torn Paper Bottom Edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 14"
          preserveAspectRatio="none"
          className="torn-header-edge pointer-events-none absolute -bottom-3 left-0 h-3 w-full text-[#F5E9DA]"
        >
          <path
            fill="currentColor"
            fillOpacity={scrolled ? 0.95 : 0.92}
            d="M0,0 L1440,0 L1440,5 L1405,8 L1370,4 L1328,9 L1284,4 L1242,10 L1198,5 L1150,9 L1106,3 L1054,8 L1002,4 L956,10 L908,5 L862,8 L814,4 L768,9 L720,4 L672,10 L626,5 L578,9 L532,4 L484,8 L438,3 L390,9 L342,4 L296,10 L248,5 L202,9 L154,4 L106,8 L58,3 L24,8 L0,5 Z"
          />
        </svg>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="mx-4 mt-4 rounded-2xl border border-[#C49A58]/40 bg-[#FAF3EA]/98 p-6 shadow-2xl backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-3">
              {portfolioData.navigation.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  className={cn(
                    'flex items-center justify-between border-b border-[#C49A58]/20 pb-2.5 font-editorial text-xl',
                    activeId === item.id ? 'font-semibold text-[#4A1726]' : 'text-[#38221E]'
                  )}
                >
                  <span>{item.label}</span>
                  {activeId === item.id && <span className="text-xs text-[#C49A58]">✦</span>}
                </a>
              ))}
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4A1726] px-5 py-3 font-sans-clean text-xs font-medium tracking-wider text-[#F5E9DA] uppercase"
              >
                <Send className="h-3.5 w-3.5 text-[#D9A5A5]" />
                <span>Let&apos;s Connect →</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
