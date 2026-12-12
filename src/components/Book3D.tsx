import { RefObject } from 'react';
import { portfolioData } from '../data/portfolioData';

export interface Book3DRefs {
  assemblyRef: RefObject<HTMLDivElement | null>;
  coverRef: RefObject<HTMLDivElement | null>;
  ribbonRef: RefObject<HTMLDivElement | null>;
  leaf1Ref: RefObject<HTMLDivElement | null>;
  leaf2Ref: RefObject<HTMLDivElement | null>;
  leaf3Ref: RefObject<HTMLDivElement | null>;
  innerSpreadRef: RefObject<HTMLDivElement | null>;
  shadowRef: RefObject<HTMLDivElement | null>;
}

interface Book3DProps {
  refs: Book3DRefs;
  onChapterJump?: (id: string) => void;
}

export function Book3D({ refs, onChapterJump }: Book3DProps) {
  return (
    <div className="book-scene relative flex items-center justify-center select-none">
      {/* Ground Cast Shadow beneath the Book */}
      <div
        ref={refs.shadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-7 left-1/2 h-12 w-[88%] -translate-x-1/2 rounded-full bg-[#240D12]/45 blur-2xl"
      />

      {/* Main 3D Book Assembly */}
      <div
        ref={refs.assemblyRef}
        className="book-assembly relative h-[320px] w-[244px] sm:h-[430px] sm:w-[330px] lg:h-[470px] lg:w-[365px]"
      >
        {/* Torn Vintage Paper Sheets tucked underneath the book */}
        <div
          aria-hidden="true"
          className="parchment-sheet torn-edge-note pointer-events-none absolute -inset-x-5 -inset-y-4 -rotate-3 opacity-85"
        />
        <div
          aria-hidden="true"
          className="parchment-sheet torn-edge-note pointer-events-none absolute -inset-x-3 -inset-y-2 rotate-2 opacity-90"
        />

        {/* Back Hardcover Base */}
        <div
          className="burgundy-leather absolute inset-0 rounded-r-xl rounded-l-sm border border-[#2C0B15] shadow-[var(--shadow-book)]"
          style={{ transform: 'translateZ(-16px)' }}
        />

        {/* Visible Cream Deckled Page Thickness (Right & Bottom edges) */}
        <div
          aria-hidden="true"
          className="book-pages-edge-right pointer-events-none absolute bottom-2 right-0 top-2 w-4 rounded-r-md"
          style={{ transform: 'translateZ(-6px)' }}
        />
        <div
          aria-hidden="true"
          className="book-pages-edge-bottom pointer-events-none absolute bottom-0 left-6 right-1.5 h-3.5 rounded-b-md"
          style={{ transform: 'translateZ(-6px)' }}
        />

        {/* Base Right Interior Page (Visible once cover & leaves open) */}
        <div
          ref={refs.innerSpreadRef}
          className="parchment-sheet absolute bottom-2.5 left-4 right-2.5 top-2.5 flex flex-col justify-between overflow-hidden rounded-r-lg border border-[#C49A58]/35 p-5 sm:p-7"
          style={{ transform: 'translateZ(-2px)' }}
        >
          {/* Spine inner shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#38221E]/22 via-[#38221E]/7 to-transparent"
          />

          <div className="relative z-10 flex items-center justify-between border-b border-[#C49A58]/35 pb-2">
            <span className="font-sans-clean text-[9px] font-semibold tracking-[0.26em] text-[#651F32] uppercase">
              {portfolioData.about.chapterNumber}
            </span>
            <span className="font-editorial text-xs italic text-[#6C4D45]">p. 01</span>
          </div>

          <div className="relative z-10 my-auto py-3">
            <p className="font-handwriting text-xl text-[#651F32]">Inside these pages...</p>
            <h2 className="mt-1 font-editorial text-2xl font-semibold leading-tight text-[#4A1726] sm:text-3xl">
              {portfolioData.about.heading}
            </h2>
            <p className="mt-3 font-sans-clean text-[11px] leading-relaxed text-[#38221E]/85 sm:text-xs">
              {portfolioData.about.introduction}
            </p>
            <blockquote className="mt-4 border-l-2 border-[#C49A58] pl-3 font-handwriting text-lg leading-snug text-[#4A1726]">
              &ldquo;{portfolioData.about.quotation}&rdquo;
            </blockquote>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-[#C49A58]/30 pt-2.5">
            <span className="font-script text-xl text-[#4A1726]">{portfolioData.brand.scriptName}</span>
            <button
              type="button"
              onClick={() => onChapterJump?.('about')}
              className="font-sans-clean text-[10px] font-semibold tracking-[0.18em] text-[#651F32] uppercase underline decoration-[#C49A58] underline-offset-4 hover:text-[#4A1726]"
            >
              Read Chapter →
            </button>
          </div>
        </div>

        {/* Turning Paper Leaf 3 (Back face becomes Left Page of Final Spread!) */}
        <div ref={refs.leaf3Ref} className="book-leaf z-10">
          <div className="book-leaf-front parchment-sheet flex flex-col items-center justify-center border border-[#C49A58]/25 p-6 text-center">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#38221E]/18 to-transparent" />
            <span className="text-xs tracking-[0.3em] text-[#C49A58]">✦ ✦ ✦</span>
            <p className="mt-3 font-editorial text-xl italic text-[#4A1726]">
              {portfolioData.brand.tagline}
            </p>
          </div>
          <div className="book-leaf-back parchment-sheet flex flex-col justify-between border border-[#C49A58]/35 p-5 sm:p-7">
            <div className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[#38221E]/22 via-[#38221E]/8 to-transparent" />
            <div className="border-b border-[#C49A58]/35 pb-2 text-right">
              <span className="font-sans-clean text-[9px] font-semibold tracking-[0.24em] text-[#651F32] uppercase">
                Table of Chapters
              </span>
            </div>
            <ul className="my-auto space-y-2 text-left">
              {[
                { num: '01', label: 'About Me', id: 'about' },
                { num: '02', label: 'Creative Journey', id: 'journey' },
                { num: '03', label: 'Selected Projects', id: 'projects' },
                { num: '04', label: 'Craft & Skills', id: 'skills' },
                { num: '05', label: 'Experience', id: 'experience' },
                { num: '06', label: 'Beyond Work', id: 'beyond' },
                { num: '07', label: "Let's Connect", id: 'contact' },
              ].map((ch) => (
                <li key={ch.id}>
                  <button
                    type="button"
                    onClick={() => onChapterJump?.(ch.id)}
                    className="group flex w-full items-baseline justify-between border-b border-dotted border-[#C49A58]/35 pb-1 text-left transition-colors hover:text-[#651F32]"
                  >
                    <span className="font-editorial text-sm font-medium text-[#38221E] group-hover:text-[#651F32] sm:text-base">
                      <span className="mr-2 font-sans-clean text-[10px] text-[#C49A58]">{ch.num}</span>
                      {ch.label}
                    </span>
                    <span className="text-[10px] text-[#C49A58] opacity-60 group-hover:opacity-100">
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="font-handwriting text-right text-base text-[#651F32]">
              Turn the page with your scroll ↓
            </p>
          </div>
        </div>

        {/* Turning Paper Leaf 2 */}
        <div ref={refs.leaf2Ref} className="book-leaf z-20">
          <div className="book-leaf-front parchment-sheet flex flex-col items-center justify-center border border-[#C49A58]/25 p-6 text-center">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#38221E]/18 to-transparent" />
            <p className="font-handwriting text-2xl text-[#651F32]">Prologue</p>
            <p className="mt-2 max-w-[200px] font-editorial text-sm italic text-[#38221E]/80">
              A keepsake of stories, design craft, and thoughtful digital experiences.
            </p>
          </div>
          <div className="book-leaf-back parchment-sheet border border-[#C49A58]/25" />
        </div>

        {/* Turning Paper Leaf 1 (Top cream flyleaf) */}
        <div ref={refs.leaf1Ref} className="book-leaf z-30">
          <div className="book-leaf-front parchment-sheet flex flex-col items-center justify-center border border-[#C49A58]/30 p-6 text-center">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#38221E]/22 to-transparent" />
            <span className="font-script text-4xl text-[#4A1726]">
              {portfolioData.brand.scriptName}
            </span>
            <div className="my-2 h-px w-16 bg-[#C49A58]/60" />
            <span className="font-sans-clean text-[9px] tracking-[0.28em] text-[#6C4D45] uppercase">
              {portfolioData.brand.subtitle}
            </span>
          </div>
          <div className="book-leaf-back parchment-sheet border border-[#C49A58]/25" />
        </div>

        {/* FRONT LEATHER COVER (Rotates open around left spine!) */}
        <div ref={refs.coverRef} className="book-cover-front z-40">
          {/* Outer Burgundy Leather Front Face */}
          <div className="book-cover-face burgundy-leather overflow-hidden rounded-r-xl rounded-l-md border border-[#2C0B15] shadow-[var(--shadow-book)]">
            {/* Raised Spine Left Edge */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-9 border-r border-[#2C0B15]/80 bg-gradient-to-r from-[#2D0B14] via-[#5A1E2F] to-[#3B101C] sm:w-11"
            >
              {[18, 34, 50, 66, 82].map((pct) => (
                <div
                  key={pct}
                  style={{ top: `${pct}%` }}
                  className="book-spine-band absolute inset-x-0 h-2.5"
                />
              ))}
            </div>

            {/* Subtle Top-Left Warm Studio Specular Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#F0D4D0]/14 via-transparent to-[#1B060B]/45"
            />

            {/* Gold Tooled Double Border Frame */}
            <div className="pointer-events-none absolute bottom-4 left-12 right-4 top-4 rounded-sm border border-[#C49A58]/70 sm:left-14">
              <div className="absolute inset-1.5 border border-[#C49A58]/35" />
            </div>

            {/* Ornate Antique Gold Brass Corner Brackets (Top-Right & Bottom-Right) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 60 60"
              className="pointer-events-none absolute right-2 top-2 h-11 w-11 text-[#D8B272] drop-shadow"
            >
              <path
                d="M12,4 L54,4 L54,46 L46,46 L46,12 L12,12 Z"
                fill="currentColor"
                opacity="0.92"
              />
              <circle cx="48" cy="10" r="2.2" fill="#4A1726" />
              <path
                d="M22,12 C32,12 46,24 46,36"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 60 60"
              className="pointer-events-none absolute bottom-2 right-2 h-11 w-11 rotate-90 text-[#D8B272] drop-shadow"
            >
              <path
                d="M12,4 L54,4 L54,46 L46,46 L46,12 L12,12 Z"
                fill="currentColor"
                opacity="0.92"
              />
              <circle cx="48" cy="10" r="2.2" fill="#4A1726" />
              <path
                d="M22,12 C32,12 46,24 46,36"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>

            {/* Dried Baby's Breath Botanical Sprig tucked on top-left of cover */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 150"
              className="pointer-events-none absolute left-4 top-4 h-28 w-24 drop-shadow-[0_6px_8px_rgba(18,5,8,0.6)] sm:h-32 sm:w-28"
            >
              <path
                d="M36,136 C44,104 56,74 74,34 M48,96 C34,76 28,58 26,42 M54,82 C70,68 82,56 90,40"
                fill="none"
                stroke="#8D6E59"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {[
                [74, 32, 6],
                [64, 42, 5.5],
                [84, 44, 5],
                [56, 56, 5],
                [70, 62, 4.5],
                [34, 46, 5],
                [26, 38, 4.5],
                [42, 62, 4],
                [88, 36, 4.5],
              ].map(([cx, cy, r], idx) => (
                <g key={idx}>
                  <circle cx={cx} cy={cy} r={r} fill="#F0D4D0" />
                  <circle cx={cx - 1.5} cy={cy - 1.5} r={r * 0.45} fill="#FAF3EA" />
                </g>
              ))}
            </svg>

            {/* Embossed Gold Foil Cover Typography */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center pl-10 pr-5 text-center sm:pl-14 sm:pr-7">
              {/* Tiny Gold Ribbon Bow Flourish */}
              <svg
                aria-hidden="true"
                viewBox="0 0 80 34"
                className="mb-1.5 h-5 w-12 text-[#D8B272] sm:mb-2 sm:h-7 sm:w-16"
              >
                <path
                  d="M40,16 C28,4 12,8 16,18 C20,25 32,20 40,16 C48,20 60,25 64,18 C68,8 52,4 40,16 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M40,16 L32,30 M40,16 L48,30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              <h1 className="gold-foil-text font-script text-4xl leading-none sm:text-6xl">
                {portfolioData.brand.scriptName}&apos;s
              </h1>
              <p className="gold-foil-text mt-1 font-display text-base font-medium tracking-[0.26em] uppercase sm:text-xl sm:tracking-[0.28em]">
                PORTFOLIO
              </p>

              {/* Divider + Star */}
              <div className="my-3.5 flex w-28 items-center gap-2 sm:my-5 sm:w-36">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C49A58]" />
                <span className="text-xs text-[#E3C485]" aria-hidden="true">
                  ✦
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C49A58]" />
              </div>

              <div className="space-y-1 font-editorial text-[10px] tracking-[0.2em] text-[#E6C995]/90 uppercase sm:text-sm sm:tracking-[0.22em]">
                {portfolioData.brand.coverSubtitleLines.map((line, i) => (
                  <p key={i}>
                    {line}
                    {i === portfolioData.brand.coverSubtitleLines.length - 1 ? ' ♡' : ''}
                  </p>
                ))}
              </div>
            </div>

            {/* Burgundy Silk Ribbon Tied in a Bow on Right Cover Edge */}
            <div
              ref={refs.ribbonRef}
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 top-[53%] z-20 -translate-y-1/2"
            >
              <svg viewBox="0 0 110 130" className="h-28 w-24 drop-shadow-[0_10px_14px_rgba(20,5,9,0.55)] sm:h-32 sm:w-28">
                <defs>
                  <linearGradient id="silkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9C3852" />
                    <stop offset="50%" stopColor="#651F32" />
                    <stop offset="100%" stopColor="#3B0D19" />
                  </linearGradient>
                </defs>
                {/* Ribbon tails */}
                <path d="M52,58 L30,118 L43,110 L56,64 Z" fill="url(#silkGrad)" />
                <path d="M56,58 L78,120 L66,112 L52,64 Z" fill="url(#silkGrad)" />
                {/* Left & Right satin bow loops */}
                <path
                  d="M52,56 C26,34 8,42 14,62 C19,78 40,68 52,56 Z"
                  fill="url(#silkGrad)"
                  stroke="#D9A5A5"
                  strokeOpacity="0.28"
                />
                <path
                  d="M56,56 C82,30 100,38 94,60 C89,76 68,66 56,56 Z"
                  fill="url(#silkGrad)"
                  stroke="#D9A5A5"
                  strokeOpacity="0.28"
                />
                {/* Center silk knot */}
                <ellipse cx="54" cy="57" rx="8" ry="9" fill="#7D263E" stroke="#4A1726" />
              </svg>
            </div>
          </div>

          {/* Inner Front Cover Endpaper (Visible once cover swings open!) */}
          <div className="book-cover-inner burgundy-leather flex flex-col items-center justify-center rounded-l-xl rounded-r-md border border-[#C49A58]/40 p-6 shadow-inner">
            <div className="parchment-sheet flex w-full max-w-[220px] flex-col items-center border border-[#C49A58]/70 px-5 py-7 text-center shadow-lg">
              <span className="text-[10px] tracking-[0.28em] text-[#C49A58] uppercase">
                Ex Libris
              </span>
              <span className="mt-2 font-script text-4xl text-[#4A1726]">
                {portfolioData.brand.scriptName}
              </span>
              <div className="my-2.5 h-px w-12 bg-[#C49A58]" />
              <p className="font-editorial text-xs italic text-[#6C4D45]">
                {portfolioData.brand.tagline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
