import { useRef } from 'react';
import { Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Book3D } from '../components/Book3D';
import { PolaroidFrame } from '../components/PolaroidFrame';
import { TornPaperNote } from '../components/TornPaperNote';
import {
  BotanicalCornerRight,
  FilmStripProp,
  FountainPenProp,
  LatteCupProp,
  VintagePostageStamp,
  VintageTravelMapProp,
} from '../components/ScrapbookElements';
import { useBookScrollAnimation } from '../animations/useBookScrollAnimation';
import { useIsTouchDevice, useReducedMotion } from '../utils/useReducedMotion';

export function HeroBookSection() {
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const pinRef = useRef<HTMLDivElement>(null);
  const leftGroupRef = useRef<HTMLDivElement>(null);
  const rightGroupRef = useRef<HTMLDivElement>(null);
  const ambientGroupRef = useRef<HTMLDivElement>(null);
  const mobileCollageTopRef = useRef<HTMLDivElement>(null);
  const mobileCollageBottomRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const creamOverlayRef = useRef<HTMLDivElement>(null);

  const assemblyRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const leaf1Ref = useRef<HTMLDivElement>(null);
  const leaf2Ref = useRef<HTMLDivElement>(null);
  const leaf3Ref = useRef<HTMLDivElement>(null);
  const innerSpreadRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  const bookRefs = {
    assemblyRef,
    coverRef,
    ribbonRef,
    leaf1Ref,
    leaf2Ref,
    leaf3Ref,
    innerSpreadRef,
    shadowRef,
  };

  useBookScrollAnimation({
    pinRef,
    leftGroupRef,
    rightGroupRef,
    ambientGroupRef,
    mobileCollageTopRef,
    mobileCollageBottomRef,
    scrollCueRef,
    creamOverlayRef,
    bookRefs,
    reducedMotion,
  });

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || reducedMotion || !pinRef.current) return;
    const { clientX, clientY } = e;
    const xPct = (clientX / window.innerWidth - 0.5) * 2;
    const yPct = (clientY / window.innerHeight - 0.5) * 2;

    if (leftGroupRef.current) {
      leftGroupRef.current.style.marginLeft = `${xPct * -10}px`;
      leftGroupRef.current.style.marginTop = `${yPct * -8}px`;
    }
    if (rightGroupRef.current) {
      rightGroupRef.current.style.marginRight = `${xPct * 10}px`;
      rightGroupRef.current.style.marginTop = `${yPct * 8}px`;
    }
  };

  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative w-full">
      <div
        ref={pinRef}
        onMouseMove={handleHeroMouseMove}
        className="scrapbook-desk-bg relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pb-5 pt-16 sm:px-8 sm:pb-10 sm:pt-24"
      >
        {/* Warm Editorial Cream Transition Layer (fades in as book opens into Chapter 01) */}
        <div
          ref={creamOverlayRef}
          aria-hidden="true"
          className="paper-texture-bg pointer-events-none fixed inset-0 z-0 opacity-0"
        />

        {/* Ambient Corner Ephemera (Map, Antique Rim, Botanicals) */}
        <div
          ref={ambientGroupRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {/* Top-Left Brass Frame Edge & Leaves */}
          <div className="hidden md:block">
            <div className="absolute -left-12 -top-10 h-40 w-40 rounded-full border-[10px] border-[#9A723A]/55 shadow-lg" />
            <svg viewBox="0 0 140 120" className="absolute left-6 top-16 h-28 w-32 text-[#5E6D4B]">
              <path d="M10,10 C32,26 56,52 72,88" fill="none" stroke="currentColor" strokeWidth="2" />
              <ellipse cx="38" cy="36" rx="14" ry="6" transform="rotate(-24 38 36)" fill="currentColor" opacity="0.88" />
              <ellipse cx="56" cy="54" rx="15" ry="6" transform="rotate(18 56 54)" fill="#6D7E57" opacity="0.88" />
              <ellipse cx="64" cy="74" rx="12" ry="5" transform="rotate(-18 64 74)" fill="currentColor" opacity="0.85" />
            </svg>
          </div>

          {/* Bottom-Left Vintage Travel Map */}
          <div className="absolute -bottom-8 left-2 hidden md:block lg:left-12">
            <VintageTravelMapProp />
          </div>

          {/* Top-Right Blush Lily Floral Corner */}
          <div className="absolute -right-8 top-14 hidden md:block lg:right-2">
            <BotanicalCornerRight />
          </div>
        </div>

        {/* MOBILE TOP COLLAGE STRIP (< md) */}
        <div
          ref={mobileCollageTopRef}
          className="relative z-10 mb-2 flex w-full max-w-sm items-center justify-between px-2 md:hidden"
        >
          <PolaroidFrame
            image={portfolioData.scrapbookHero.leftPolaroidTop.image}
            alt={portfolioData.scrapbookHero.leftPolaroidTop.alt}
            rotation={-6}
            className="w-24 pb-2.5"
            imageClassName="aspect-square"
          />
          <TornPaperNote variant="pink" rotation={4} className="w-36 p-2.5">
            <ul className="space-y-0.5 font-handwriting text-sm text-[#4A1726]">
              {portfolioData.scrapbookHero.leftChecklist.slice(0, 4).map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-[#651F32]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </TornPaperNote>
        </div>

        {/* MAIN DESKTOP / TABLET STAGE */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1380px] items-center justify-center">
          {/* LEFT SCRAPBOOK COLLAGE (Tablet & Desktop) */}
          <div
            ref={leftGroupRef}
            className="relative hidden flex-1 items-center justify-end pr-4 transition-[margin] duration-300 ease-out md:flex lg:pr-10"
          >
            <div className="relative h-[470px] w-[300px] lg:w-[360px]">
              {/* Top Overlapping Polaroid */}
              <div className="absolute right-6 top-0 z-10 w-48 lg:right-8 lg:w-56">
                <PolaroidFrame
                  image={portfolioData.scrapbookHero.leftPolaroidTop.image}
                  alt={portfolioData.scrapbookHero.leftPolaroidTop.alt}
                  rotation={-8}
                  imageClassName="aspect-[1/1]"
                />
              </div>

              {/* Bottom Overlapping Workspace Polaroid */}
              <div className="absolute bottom-2 right-12 z-10 w-48 lg:right-14 lg:w-56">
                <PolaroidFrame
                  image={portfolioData.scrapbookHero.leftPolaroidBottom.image}
                  alt={portfolioData.scrapbookHero.leftPolaroidBottom.alt}
                  rotation={-11}
                  imageClassName="aspect-[1/1]"
                />
              </div>

              {/* Pink Handwritten Checklist Pinned Between Polaroids */}
              <div className="absolute left-0 top-[34%] z-20 w-40 lg:left-2 lg:w-44">
                <TornPaperNote variant="pink" rotation={-10}>
                  <ul className="space-y-1.5 font-handwriting text-lg leading-tight text-[#38221E] lg:text-xl">
                    {portfolioData.scrapbookHero.leftChecklist.map((item, idx) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="flex h-4 w-4 items-center justify-center border border-[#4A1726]/65 text-[#4A1726]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>
                          {item}
                          {idx === portfolioData.scrapbookHero.leftChecklist.length - 1 ? ' ♡' : ''}
                        </span>
                      </li>
                    ))}
                  </ul>
                </TornPaperNote>
              </div>
            </div>
          </div>

          {/* CENTERPIECE: 3D BURGUNDY LEATHER BOOK */}
          <div className="relative z-30 flex shrink-0 flex-col items-center">
            <Book3D refs={bookRefs} onChapterJump={jumpToSection} />
          </div>

          {/* RIGHT SCRAPBOOK COLLAGE (Tablet & Desktop) */}
          <div
            ref={rightGroupRef}
            className="relative hidden flex-1 items-center justify-start pl-4 transition-[margin] duration-300 ease-out md:flex lg:pl-10"
          >
            <div className="relative h-[470px] w-[310px] lg:w-[370px]">
              {/* Torn Cream Note: "A Creative Soul" */}
              <div className="absolute left-2 top-3 z-20 w-40 lg:left-4 lg:w-44">
                <TornPaperNote variant="cream" rotation={-5}>
                  <p className="font-handwriting text-center text-2xl leading-snug text-[#4A1726]">
                    {portfolioData.scrapbookHero.rightNoteTitle} ♡
                  </p>
                </TornPaperNote>
              </div>

              {/* Vertical 35mm Film Strip */}
              <div className="absolute right-6 top-2 z-10 lg:right-12">
                <FilmStripProp />
              </div>

              {/* Hand-drawn chalk pink heart doodle */}
              <svg
                aria-hidden="true"
                viewBox="0 0 40 36"
                className="pointer-events-none absolute right-0 top-[34%] z-20 h-9 w-9 text-[#D9A5A5]"
              >
                <path
                  d="M20,31 C8,22 3,14 7,8 C11,3 17,6 20,11 C23,6 29,3 33,8 C37,14 32,22 20,31 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
              </svg>

              {/* Latte Art Coffee Cup */}
              <div className="absolute -right-4 top-[42%] z-20 lg:-right-2">
                <LatteCupProp />
              </div>

              {/* Fountain Pen Resting Diagonally */}
              <div className="absolute right-2 bottom-24 z-30">
                <FountainPenProp />
              </div>

              {/* Bottom Right Torn Cream Checklist */}
              <div className="absolute bottom-0 left-6 z-20 w-44 lg:left-10 lg:w-48">
                <TornPaperNote variant="cream" rotation={-6}>
                  <ul className="space-y-1 font-handwriting text-lg leading-tight text-[#38221E] lg:text-xl">
                    {portfolioData.scrapbookHero.rightChecklist.map((item, idx) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="flex h-3.5 w-3.5 items-center justify-center border border-[#4A1726]/65 text-[#4A1726]">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        <span>
                          {item}
                          {idx === portfolioData.scrapbookHero.rightChecklist.length - 1 ? ' ♡' : ''}
                        </span>
                      </li>
                    ))}
                  </ul>
                </TornPaperNote>
              </div>

              {/* Postage Stamp Tucked Beside Checklist */}
              <div className="absolute bottom-2 -left-2 z-20">
                <VintagePostageStamp />
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE BOTTOM COLLAGE STRIP (< md) */}
        <div
          ref={mobileCollageBottomRef}
          className="relative z-10 mt-2 flex w-full max-w-sm items-center justify-between px-2 md:hidden"
        >
          <TornPaperNote variant="cream" rotation={-4} className="w-40 p-2.5">
            <p className="font-handwriting text-lg leading-tight text-[#4A1726]">
              {portfolioData.scrapbookHero.rightNoteTitle} ♡
            </p>
            <p className="mt-0.5 font-handwriting text-xs text-[#6C4D45]">
              Learner · Creator · Dreamer
            </p>
          </TornPaperNote>
          <PolaroidFrame
            image={portfolioData.scrapbookHero.leftPolaroidBottom.image}
            alt={portfolioData.scrapbookHero.leftPolaroidBottom.alt}
            rotation={5}
            className="w-24 pb-2.5"
            imageClassName="aspect-square"
          />
        </div>

        {/* HANDWRITTEN INSTRUCTION & SCROLL CUE BELOW BOOK */}
        <div
          ref={scrollCueRef}
          className="relative z-30 mt-3 flex flex-col items-center text-center sm:mt-7"
        >
          <div className="flex items-center gap-1.5 font-handwriting text-2xl text-[#38221E] sm:text-3xl">
            <span className="underline decoration-[#4A1726]/60 decoration-1 underline-offset-4">
              {portfolioData.brand.coverPrompt}
            </span>
            <span className="text-[#651F32]" aria-hidden="true">
              ♡ ↗
            </span>
          </div>

          {reducedMotion ? (
            <button
              type="button"
              onClick={() => jumpToSection('about')}
              className="mt-3 rounded-full bg-[#4A1726] px-6 py-2.5 font-sans-clean text-xs font-medium tracking-[0.2em] text-[#F5E9DA] uppercase shadow-md transition hover:bg-[#651F32]"
            >
              Enter Portfolio ↓
            </button>
          ) : (
            <button
              type="button"
              onClick={() => jumpToSection('about')}
              aria-label="Scroll down to open portfolio book"
              className="group mt-3 flex flex-col items-center gap-1.5 focus:outline-none"
            >
              <div className="flex h-7 w-4 items-start justify-center rounded-full border-[1.6px] border-[#4A1726]/75 p-1">
                <span className="h-1.5 w-1 animate-bounce rounded-full bg-[#4A1726]" />
              </div>
              <span className="font-sans-clean text-[10px] font-medium tracking-[0.28em] text-[#38221E]/80 uppercase transition-colors group-hover:text-[#4A1726]">
                {portfolioData.brand.scrollCue} ↓
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
