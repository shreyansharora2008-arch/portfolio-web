import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ChapterHeading } from '../components/ChapterHeading';
import { PolaroidFrame } from '../components/PolaroidFrame';
import { TornPaperNote } from '../components/TornPaperNote';
import { MagneticButton } from '../components/MagneticButton';
import { ScrollScene } from '../components/motion/ScrollScene';
import { ParallaxLayer } from '../components/motion/ParallaxLayer';
import { FloatingPhoto } from '../components/motion/FloatingPhoto';
import { ThreeDReveal } from '../components/motion/ThreeDReveal';
import { useReducedMotion } from '../utils/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const reducedMotion = useReducedMotion();
  const { about, scrapbookHero } = portfolioData;

  const sectionRef = useRef<HTMLElement>(null);
  const mainPortraitRef = useRef<HTMLDivElement>(null);
  const miniTopRef = useRef<HTMLDivElement>(null);
  const miniBottomRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          end: 'center 42%',
          scrub: 1,
        },
      });

      tl.fromTo(
        mainPortraitRef.current,
        { scale: 0.82, z: -150, rotateY: 16, rotateX: 10, opacity: 0.35 },
        { scale: 1, z: 0, rotateY: 0, rotateX: 0, opacity: 1, ease: 'power2.out' },
        0
      )
        .fromTo(
          miniTopRef.current,
          { x: 42, y: 24, scale: 0.65, rotateZ: 4, opacity: 0 },
          { x: -18, y: -14, scale: 1, rotateZ: -11, opacity: 0.96, ease: 'power2.out' },
          0.14
        )
        .fromTo(
          miniBottomRef.current,
          { x: -38, y: -20, scale: 0.65, rotateZ: -4, opacity: 0 },
          { x: 18, y: 12, scale: 1, rotateZ: 9, opacity: 0.96, ease: 'power2.out' },
          0.2
        )
        .fromTo(
          noteRef.current,
          { x: 54, y: 18, rotateZ: 12, opacity: 0 },
          { x: 0, y: 0, rotateZ: 4, opacity: 1, ease: 'power2.out' },
          0.32
        );
    });

    mm.add('(max-width: 767px)', () => {
      gsap.fromTo(
        mainPortraitRef.current,
        { scale: 0.9, y: 26, opacity: 0.45 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            end: 'top 35%',
            scrub: 0.8,
          },
        }
      );
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const goToJourney = () => {
    const el = document.getElementById('journey');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="paper-texture-bg relative overflow-hidden border-t border-[#C49A58]/25 py-20 sm:py-28"
    >
      {/* Subtle decorative botanical glow at background depth */}
      <ParallaxLayer
        depth="background"
        className="pointer-events-none absolute -right-16 top-12"
      >
        <div
          aria-hidden="true"
          className="h-72 w-72 rounded-full bg-[#D9A5A5]/20 blur-3xl"
        />
      </ParallaxLayer>

      <ScrollScene className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: 3D Layered Polaroid Portrait Composition */}
          <div className="preserve-3d relative mx-auto w-full max-w-md lg:col-span-5">
            {/* Background Decorative Paper Layers moving at distinct depths */}
            <ParallaxLayer
              depth="background"
              yOffset={30}
              rotateZ={-4}
              className="pointer-events-none absolute -left-5 -top-6 h-[95%] w-[94%]"
            >
              <div
                aria-hidden="true"
                className="parchment-sheet torn-edge-note h-full w-full -rotate-6 opacity-80"
              />
            </ParallaxLayer>

            <ParallaxLayer
              depth="decorative"
              yOffset={-24}
              rotateZ={4}
              className="pointer-events-none absolute -bottom-6 -right-4 h-44 w-52"
            >
              <div
                aria-hidden="true"
                className="pink-note-sheet torn-edge-note h-full w-full rotate-6 opacity-85"
              />
            </ParallaxLayer>

            {/* Secondary Mini Polaroid 1 (emerges from behind top-left) */}
            <div
              ref={miniTopRef}
              className="gpu-3d pointer-events-none absolute -left-8 -top-6 z-0 hidden w-32 sm:block"
            >
              <PolaroidFrame
                image={scrapbookHero.leftPolaroidTop.image}
                alt={scrapbookHero.leftPolaroidTop.alt}
                caption="Sunset"
                rotation={-8}
                className="pb-3 shadow-lg"
                imageClassName="aspect-square"
              />
            </div>

            {/* Secondary Mini Polaroid 2 (emerges from behind bottom-right) */}
            <div
              ref={miniBottomRef}
              className="gpu-3d pointer-events-none absolute -bottom-6 -right-6 z-0 hidden w-32 sm:block"
            >
              <PolaroidFrame
                image={scrapbookHero.leftPolaroidBottom.image}
                alt={scrapbookHero.leftPolaroidBottom.alt}
                caption="Studio"
                rotation={7}
                className="pb-3 shadow-lg"
                imageClassName="aspect-square"
              />
            </div>

            {/* Main Hero Portrait Polaroid with 3D Scroll Emergence + Mouse Tilt */}
            <div ref={mainPortraitRef} className="gpu-3d preserve-3d relative z-10">
              <FloatingPhoto
                image={about.portraitImage}
                alt={about.portraitAlt}
                caption={about.polaroidCaption}
                rotation={-2.5}
                maxTilt={6}
                showTape
                imageClassName="aspect-[4/5]"
              />
            </div>

            {/* Handwritten Margin Sticker sliding in */}
            <div ref={noteRef} className="gpu-3d relative z-20 -mt-7 ml-auto mr-2 w-56 sm:w-64">
              <TornPaperNote variant="cream" rotation={4} className="shadow-lg">
                <p className="font-handwriting text-lg leading-snug text-[#4A1726]">
                  &ldquo;Collecting stories in paper, light, and thoughtful craft.&rdquo; ♡
                </p>
              </TornPaperNote>
            </div>
          </div>

          {/* RIGHT: Editorial Biography & Masked Text Reveals */}
          <div className="lg:col-span-7">
            <ChapterHeading chapterNumber={about.chapterNumber} heading={about.heading} />

            {/* Editable Name & Title Band */}
            <ThreeDReveal variant="mask-up" delay={0.05}>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#C49A58]/35 py-4">
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#4A1726] sm:text-3xl">
                    {about.name}
                  </p>
                  <p className="font-sans-clean text-xs font-medium tracking-[0.18em] text-[#651F32] uppercase">
                    {about.professionalTitle}
                  </p>
                </div>

                <div className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-[#C49A58]/45 bg-[#FAF3EA] px-3.5 py-1.5 text-xs text-[#38221E]">
                  <MapPin className="h-3.5 w-3.5 text-[#651F32]" />
                  <span>{about.location}</span>
                </div>
              </div>
            </ThreeDReveal>

            {/* Bio & Philosophy Masked Lines */}
            <div className="mt-6 space-y-4 font-sans-clean text-sm leading-relaxed text-[#38221E]/90 sm:text-[15px]">
              <ThreeDReveal variant="mask-up" delay={0.1}>
                <p>{about.introduction}</p>
              </ThreeDReveal>
              <ThreeDReveal variant="mask-up" delay={0.16}>
                <p className="text-[#38221E]/85">{about.philosophy}</p>
              </ThreeDReveal>
              <ThreeDReveal variant="mask-up" delay={0.22}>
                <p className="text-[#6C4D45]">{about.personalityStatement}</p>
              </ThreeDReveal>
            </div>

            {/* Handwritten Quotation unfolding in 3D */}
            <ThreeDReveal variant="unfold" delay={0.18}>
              <blockquote className="relative mt-7 rounded-r-xl border-l-[3px] border-[#651F32] bg-[#FAF3EA]/80 px-6 py-5 shadow-sm">
                <Sparkles
                  aria-hidden="true"
                  className="mb-1 h-4 w-4 text-[#C49A58]"
                />
                <p className="font-handwriting text-2xl leading-snug text-[#4A1726] sm:text-[1.75rem]">
                  &ldquo;{about.quotation}&rdquo;
                </p>
              </blockquote>
            </ThreeDReveal>

            <ThreeDReveal variant="depth-tilt" delay={0.22}>
              <div className="mt-8">
                <MagneticButton
                  onClick={goToJourney}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#4A1726] px-7 py-3.5 font-sans-clean text-xs font-semibold tracking-[0.16em] text-[#F5E9DA] uppercase shadow-lg transition hover:bg-[#651F32]"
                >
                  <span>{about.ctaLabel}</span>
                  <span aria-hidden="true">→</span>
                </MagneticButton>
              </div>
            </ThreeDReveal>
          </div>
        </div>
      </ScrollScene>
    </section>
  );
}
