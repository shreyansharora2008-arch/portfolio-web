import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolioData';
import { ChapterHeading } from '../components/ChapterHeading';
import { ProjectModal } from '../components/ProjectModal';
import { TornPaperNote } from '../components/TornPaperNote';
import { ScrollScene } from '../components/motion/ScrollScene';
import { InteractiveProjectCard } from '../components/motion/InteractiveProjectCard';
import { DepthCard } from '../components/motion/DepthCard';
import { useReducedMotion } from '../utils/useReducedMotion';
import { cn } from '../utils/cn';

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activePlateIndex, setActivePlateIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const { projects } = portfolioData;

  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !galleryRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const items = gsap.utils.toArray<HTMLElement>('[data-project-stage]', galleryRef.current);

      items.forEach((stage, idx) => {
        const frame = stage.querySelector<HTMLElement>('[data-project-frame]');
        const note = stage.querySelector<HTMLElement>('[data-project-note]');
        const isEven = idx % 2 === 0;

        // Track active project in focus
        ScrollTrigger.create({
          trigger: stage,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActivePlateIndex(idx),
          onEnterBack: () => setActivePlateIndex(idx),
        });

        if (frame) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: 'top 95%',
              end: 'bottom 12%',
              scrub: 1,
            },
          });

          tl.fromTo(
            frame,
            {
              scale: 0.85,
              z: -130,
              rotateX: 11,
              rotateY: isEven ? -14 : 14,
              opacity: 0.45,
            },
            {
              scale: 1.03,
              z: 24,
              rotateX: 0,
              rotateY: 0,
              opacity: 1,
              duration: 0.48,
              ease: 'power2.out',
            }
          ).to(frame, {
            scale: 0.91,
            z: -80,
            rotateX: -7,
            rotateY: isEven ? 7 : -7,
            opacity: 0.65,
            duration: 0.52,
            ease: 'power1.in',
          });
        }

        if (note) {
          gsap.fromTo(
            note,
            { y: 54, z: -40, rotateY: isEven ? 10 : -10, opacity: 0.25 },
            {
              y: -18,
              z: 36,
              rotateY: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: stage,
                start: 'top 88%',
                end: 'bottom 25%',
                scrub: 1,
              },
            }
          );
        }
      });
    });

    mm.add('(max-width: 767px)', () => {
      const items = gsap.utils.toArray<HTMLElement>('[data-project-stage]', galleryRef.current);
      items.forEach((stage) => {
        gsap.fromTo(
          stage,
          { y: 28, scale: 0.94, opacity: 0.35 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stage,
              start: 'top 90%',
              end: 'top 45%',
              scrub: 0.8,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const jumpToPlate = (idx: number) => {
    const items = galleryRef.current?.querySelectorAll<HTMLElement>('[data-project-stage]');
    const target = items?.[idx];
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="projects"
      className="paper-texture-bg relative overflow-hidden border-t border-[#C49A58]/25 py-20 sm:py-28"
    >
      <ScrollScene className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ChapterHeading
            chapterNumber={projects.chapterNumber}
            heading={projects.heading}
            intro={projects.intro}
          />

          {/* Desktop / Tablet 3D Horizontal Plate Showcase Index (no forced horizontal mobile scroll) */}
          <div
            aria-label="Project plates quick selector"
            className="hidden shrink-0 items-center gap-2 md:flex"
          >
            {projects.items.map((proj, idx) => {
              const isActive = activePlateIndex === idx;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => jumpToPlate(idx)}
                  className={cn(
                    'group relative flex shrink-0 items-center gap-2 rounded-sm border px-2.5 py-2 text-left transition-all duration-300',
                    isActive
                      ? ' -translate-y-1 border-[#4A1726] bg-[#4A1726] text-[#F5E9DA] shadow-lg'
                      : 'border-[#C49A58]/40 bg-[#FAF3EA]/90 text-[#38221E] hover:-translate-y-0.5 hover:border-[#651F32]'
                  )}
                >
                  <img
                    src={proj.coverImage}
                    alt=""
                    className="h-7 w-8 shrink-0 rounded-[2px] object-cover"
                  />
                  <div className="whitespace-nowrap">
                    <span
                      className={cn(
                        'block font-sans-clean text-[8px] font-semibold tracking-[0.18em] uppercase',
                        isActive ? 'text-[#D9A5A5]' : 'text-[#6C4D45]'
                      )}
                    >
                      {proj.chapterTag}
                    </span>
                    <span className="block font-editorial text-sm font-semibold leading-tight">
                      {proj.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Floating 3D Project Gallery */}
        <div ref={galleryRef} className="preserve-3d mt-14 space-y-20 lg:space-y-28">
          {projects.items.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <article
                key={project.id}
                data-project-stage
                className="preserve-3d relative grid items-center gap-6 lg:grid-cols-12 lg:gap-0"
              >
                {/* Floating 3D Photo Frame */}
                <div
                  data-project-frame
                  className={cn(
                    'gpu-3d preserve-3d relative',
                    isEven ? 'lg:col-span-7 lg:col-start-1' : 'lg:col-span-7 lg:col-start-6'
                  )}
                >
                  <InteractiveProjectCard
                    project={project}
                    isEven={isEven}
                    onSelect={setSelectedProject}
                  />
                </div>

                {/* Overlapping Editorial Descriptor Sheet at Foreground Z-Depth */}
                <div
                  data-project-note
                  className={cn(
                    'gpu-3d preserve-3d relative z-20',
                    isEven
                      ? 'lg:col-span-6 lg:col-start-7 lg:-ml-12'
                      : 'lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:-mr-12'
                  )}
                >
                  <DepthCard maxTilt={4} liftZ={12}>
                    <TornPaperNote
                      variant={idx === 2 ? 'pink' : 'cream'}
                      rotation={isEven ? 1.2 : -1.2}
                      className="border border-[#C49A58]/35 p-6 shadow-xl sm:p-8"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-sans-clean text-[10px] font-semibold tracking-[0.24em] text-[#651F32] uppercase">
                          {project.category}
                        </span>
                        <span className="font-editorial text-sm italic text-[#6C4D45]">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="mt-2 font-editorial text-3xl font-semibold text-[#4A1726] sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-editorial text-base italic text-[#6C4D45]">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 font-sans-clean text-sm leading-relaxed text-[#38221E]/85">
                        {project.summary}
                      </p>

                      {/* Tools Chips */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-[#C49A58]/40 bg-[#FAF3EA]/90 px-2.5 py-0.5 font-sans-clean text-[10px] font-medium text-[#38221E]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="group/btn inline-flex items-center gap-2 rounded-full bg-[#4A1726] px-5 py-2.5 font-sans-clean text-xs font-medium tracking-[0.14em] text-[#F5E9DA] uppercase shadow transition hover:bg-[#651F32]"
                        >
                          <span>View Project</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </button>
                      </div>
                    </TornPaperNote>
                  </DepthCard>
                </div>
              </article>
            );
          })}
        </div>
      </ScrollScene>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
