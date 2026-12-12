import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#230B10]/70 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="paper-texture-bg relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-[#C49A58]/60 p-6 shadow-2xl sm:p-10"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sticky float-right top-0 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#C49A58]/50 bg-[#FAF3EA] text-[#4A1726] shadow-md transition hover:bg-[#4A1726] hover:text-[#F5E9DA]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-sans-clean font-semibold tracking-[0.24em] text-[#651F32] uppercase">
                {project.chapterTag}
              </span>
              <span className="text-[#C49A58]">✦</span>
              <span className="font-sans-clean text-[#6C4D45]">{project.category}</span>
              <span className="text-[#C49A58]">·</span>
              <span className="font-editorial text-sm italic text-[#6C4D45]">{project.year}</span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-2 font-editorial text-3xl font-semibold text-[#4A1726] sm:text-5xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 font-editorial text-lg italic text-[#6C4D45] sm:text-xl">
              {project.subtitle}
            </p>

            {/* Interactive Image Showcase */}
            <div className="mt-6 overflow-hidden rounded-sm border border-[#C49A58]/35 bg-[#FAF6F0] p-2.5 shadow-lg">
              <div className="aspect-[16/9] overflow-hidden bg-[#E7D4BF]">
                <img
                  src={project.galleryImages[activeImgIdx] ?? project.coverImage}
                  alt={`${project.title} showcase plate ${activeImgIdx + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>

              {project.galleryImages.length > 1 && (
                <div className="mt-2.5 flex items-center justify-between px-1">
                  <span className="font-handwriting text-lg text-[#651F32]">
                    {project.handwrittenNote}
                  </span>
                  <div className="flex gap-2">
                    {project.galleryImages.map((img, i) => (
                      <button
                        key={img + i}
                        type="button"
                        onClick={() => setActiveImgIdx(i)}
                        className={`h-11 w-16 overflow-hidden rounded-sm border-2 transition ${
                          activeImgIdx === i
                            ? 'border-[#651F32] shadow-sm'
                            : 'border-transparent opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${i + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Meta Grid */}
            <div className="mt-6 grid gap-4 border-y border-[#C49A58]/35 py-4 sm:grid-cols-2">
              <div>
                <p className="font-sans-clean text-[10px] font-semibold tracking-[0.22em] text-[#6C4D45] uppercase">
                  Role
                </p>
                <p className="mt-1 font-editorial text-lg text-[#4A1726]">{project.role}</p>
              </div>
              <div>
                <p className="font-sans-clean text-[10px] font-semibold tracking-[0.22em] text-[#6C4D45] uppercase">
                  Tools &amp; Craft
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[#C49A58]/40 bg-[#FAF3EA] px-2.5 py-0.5 font-sans-clean text-[11px] text-[#38221E]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Case Study Narrative Sections */}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="parchment-sheet rounded-sm p-5">
                <h4 className="font-editorial text-xl font-semibold text-[#4A1726]">
                  Overview
                </h4>
                <p className="mt-2 font-sans-clean text-sm leading-relaxed text-[#38221E]/90">
                  {project.overview}
                </p>
              </div>

              <div className="parchment-sheet rounded-sm p-5">
                <h4 className="font-editorial text-xl font-semibold text-[#4A1726]">
                  Objective
                </h4>
                <p className="mt-2 font-sans-clean text-sm leading-relaxed text-[#38221E]/90">
                  {project.objective}
                </p>
              </div>

              <div className="parchment-sheet rounded-sm p-5">
                <h4 className="font-editorial text-xl font-semibold text-[#4A1726]">
                  Creative Approach
                </h4>
                <p className="mt-2 font-sans-clean text-sm leading-relaxed text-[#38221E]/90">
                  {project.creativeApproach}
                </p>
              </div>

              <div className="parchment-sheet rounded-sm p-5">
                <h4 className="font-editorial text-xl font-semibold text-[#4A1726]">
                  Process
                </h4>
                <ul className="mt-2 space-y-1.5 font-sans-clean text-sm text-[#38221E]/90">
                  {project.process.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1 text-[10px] text-[#651F32]">✦</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-sm border border-[#651F32]/25 bg-[#4A1726] p-6 text-[#F5E9DA]">
              <p className="font-sans-clean text-[10px] font-semibold tracking-[0.24em] text-[#D9A5A5] uppercase">
                Final Outcome
              </p>
              <p className="mt-2 font-editorial text-xl leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
