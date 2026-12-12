import { ProjectItem } from '../../data/portfolioData';
import { DepthCard } from './DepthCard';
import { cn } from '../../utils/cn';

interface InteractiveProjectCardProps {
  project: ProjectItem;
  isEven: boolean;
  onSelect: (project: ProjectItem) => void;
}

/**
 * Floating physical photo frame for Chapter 03 with 3D cursor tilt and editorial matting.
 */
export function InteractiveProjectCard({
  project,
  isEven,
  onSelect,
}: InteractiveProjectCardProps) {
  return (
    <DepthCard maxTilt={6.5} liftZ={18} className="group relative">
      {/* Layered Torn Paper Matting Underneath */}
      <div
        aria-hidden="true"
        className={cn(
          'parchment-sheet torn-edge-note pointer-events-none absolute -inset-3 opacity-85 transition-transform duration-500 group-hover:rotate-0',
          isEven ? '-rotate-2' : 'rotate-2'
        )}
      />

      <button
        type="button"
        onClick={() => onSelect(project)}
        data-cursor="interactive"
        data-cursor-label="View"
        className="relative block w-full overflow-hidden border border-[#C49A58]/40 bg-[#FAF6F0] p-2.5 text-left shadow-[var(--shadow-polaroid)] transition duration-500 group-hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A1726]"
      >
        <div
          className={cn(
            'relative overflow-hidden bg-[#E6D3BD]',
            project.layoutVariant === 'editorial-tall'
              ? 'aspect-[4/3] sm:aspect-[5/4]'
              : 'aspect-[16/10]'
          )}
        >
          <img
            src={project.coverImage}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#4A1726]/10 via-transparent to-[#F5E9DA]/15"
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between px-1">
          <span className="font-handwriting text-lg text-[#651F32]">
            {project.handwrittenNote} ♡
          </span>
          <span className="font-sans-clean text-[10px] font-semibold tracking-[0.22em] text-[#6C4D45] uppercase">
            {project.chapterTag} · {project.year}
          </span>
        </div>
      </button>
    </DepthCard>
  );
}
