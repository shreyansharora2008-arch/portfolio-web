import { portfolioData } from '../data/portfolioData';

export function FilmStripProp() {
  return (
    <div className="film-strip-perforations relative w-28 rotate-[11deg] rounded-[3px] px-3 py-2.5 shadow-[var(--shadow-polaroid)] transition-transform duration-500 hover:rotate-[7deg] hover:-translate-y-1 sm:w-32">
      {/* Left & Right Sprocket Holes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-2 left-1 flex flex-col justify-between"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="h-2 w-1.5 rounded-[1px] bg-[#6C4D45]/45 shadow-inner" />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-2 right-1 flex flex-col justify-between"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="h-2 w-1.5 rounded-[1px] bg-[#6C4D45]/45 shadow-inner" />
        ))}
      </div>

      <div className="space-y-2 px-1">
        {portfolioData.scrapbookHero.filmStripFrames.map((frame, idx) => (
          <div
            key={idx}
            className="aspect-[4/3] overflow-hidden border border-[#38221E]/25 bg-[#38221E]"
          >
            <img
              src={frame.image}
              alt={frame.alt}
              className="h-full w-full object-cover sepia-[0.12] contrast-[1.04]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function LatteCupProp() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-28 w-28 drop-shadow-[0_20px_28px_rgba(42,22,18,0.42)] sm:h-36 sm:w-36"
    >
      <svg viewBox="0 0 140 140" className="h-full w-full">
        <defs>
          <radialGradient id="cremaGrad" cx="46%" cy="44%" r="55%">
            <stop offset="0%" stopColor="#D7A777" />
            <stop offset="55%" stopColor="#A56A3D" />
            <stop offset="100%" stopColor="#6D3D1E" />
          </radialGradient>
          <linearGradient id="cupRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="65%" stopColor="#EDE0D1" />
            <stop offset="100%" stopColor="#CBB59F" />
          </linearGradient>
        </defs>
        {/* Cup Handle */}
        <path
          d="M18,74 C6,72 6,54 20,54"
          fill="none"
          stroke="#EFE4D6"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Outer Ceramic Cup */}
        <circle cx="76" cy="70" r="56" fill="url(#cupRim)" />
        <circle cx="76" cy="70" r="49" fill="#5D3117" />
        {/* Crema */}
        <circle cx="76" cy="70" r="47" fill="url(#cremaGrad)" />
        {/* Latte Art Heart */}
        <path
          d="M76,92 C58,79 49,64 56,53 C62,45 72,49 76,57 C80,49 90,45 96,53 C103,64 94,79 76,92 Z"
          fill="#FAF2E8"
          opacity="0.93"
        />
        <path
          d="M76,84 C65,75 60,65 64,59 C68,54 74,57 76,62 C78,57 84,54 88,59 C92,65 87,75 76,84 Z"
          fill="#B67A4B"
          opacity="0.28"
        />
      </svg>
    </div>
  );
}

export function FountainPenProp() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-44 -rotate-[34deg] drop-shadow-[0_14px_20px_rgba(32,12,10,0.42)] sm:w-52"
    >
      <svg viewBox="0 0 240 44" className="h-auto w-full">
        <defs>
          <linearGradient id="penBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4F302B" />
            <stop offset="45%" stopColor="#2A1614" />
            <stop offset="100%" stopColor="#160B0A" />
          </linearGradient>
          <linearGradient id="penGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F1D599" />
            <stop offset="50%" stopColor="#C49A58" />
            <stop offset="100%" stopColor="#8A6124" />
          </linearGradient>
        </defs>
        {/* Gold Nib */}
        <path d="M8,22 L42,14 L42,30 Z" fill="url(#penGold)" />
        <line x1="8" y1="22" x2="34" y2="22" stroke="#38221E" strokeWidth="1" />
        <circle cx="29" cy="22" r="1.5" fill="#38221E" />
        {/* Grip Section */}
        <rect x="42" y="13" width="32" height="18" rx="3" fill="#2A1513" />
        {/* Gold Collar */}
        <rect x="74" y="11" width="7" height="22" rx="1.5" fill="url(#penGold)" />
        {/* Barrel */}
        <path d="M81,11 L226,14 C234,15 234,29 226,30 L81,33 Z" fill="url(#penBody)" />
        <rect x="218" y="13.5" width="4" height="17" fill="url(#penGold)" />
      </svg>
    </div>
  );
}

export function VintageTravelMapProp() {
  return (
    <div
      aria-hidden="true"
      className="parchment-sheet torn-edge-note pointer-events-none relative w-52 rotate-[12deg] p-3 opacity-90 sm:w-64"
    >
      <svg viewBox="0 0 220 140" className="h-auto w-full text-[#6C4D45]/75">
        <rect
          x="6"
          y="6"
          width="208"
          height="128"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="4 3"
        />
        <path
          d="M20,98 Q64,70 96,86 T175,44"
          fill="none"
          stroke="#651F32"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />
        {/* Compass Rose */}
        <circle cx="42" cy="40" r="14" fill="none" stroke="currentColor" strokeWidth="0.9" />
        <path d="M42,22 L45,37 L60,40 L45,43 L42,58 L39,43 L24,40 L39,37 Z" fill="currentColor" opacity="0.45" />
        {/* Subtle map coastline lines */}
        <path d="M108,24 C128,44 138,62 126,92 C118,110 148,122 184,116" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        {/* Little burgundy airplane */}
        <g transform="translate(166, 36) rotate(-25)">
          <path d="M0,6 L14,0 L10,6 L14,12 Z" fill="#651F32" />
        </g>
      </svg>
    </div>
  );
}

export function BotanicalCornerRight() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none h-44 w-44 drop-shadow-[0_12px_20px_rgba(56,34,30,0.22)] sm:h-56 sm:w-56"
    >
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <radialGradient id="petalRose" cx="35%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FBF1EE" />
            <stop offset="55%" stopColor="#EBBBC0" />
            <stop offset="100%" stopColor="#C97D88" />
          </radialGradient>
        </defs>
        {/* Foliage leaves */}
        <path d="M135,120 C110,145 85,152 65,142 C85,122 110,115 135,120 Z" fill="#6D7D5C" />
        <path d="M150,80 C120,68 95,75 80,95 C106,96 130,92 150,80 Z" fill="#5D6E4D" />
        <path d="M168,145 C148,162 125,172 108,165 C124,146 146,140 168,145 Z" fill="#7B8C68" />
        {/* Blush Lily / Rose Petals */}
        <g transform="translate(132, 62)">
          <ellipse cx="0" cy="-26" rx="16" ry="30" fill="url(#petalRose)" transform="rotate(-18)" />
          <ellipse cx="22" cy="-8" rx="16" ry="30" fill="url(#petalRose)" transform="rotate(48)" />
          <ellipse cx="16" cy="20" rx="16" ry="28" fill="url(#petalRose)" transform="rotate(112)" />
          <ellipse cx="-18" cy="18" rx="16" ry="28" fill="url(#petalRose)" transform="rotate(-120)" />
          <ellipse cx="-24" cy="-8" rx="16" ry="30" fill="url(#petalRose)" transform="rotate(-62)" />
          <circle cx="0" cy="0" r="8" fill="#E3C485" />
          <circle cx="-3" cy="-3" r="2.2" fill="#651F32" />
          <circle cx="4" cy="-2" r="2" fill="#651F32" />
          <circle cx="1" cy="4" r="2" fill="#651F32" />
        </g>
      </svg>
    </div>
  );
}

export function VintagePostageStamp() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-16 -rotate-6 border-[3px] border-dotted border-[#FAF3EA] bg-[#FAF3EA] p-1 shadow-md sm:w-20"
    >
      <div className="relative aspect-[3/4] overflow-hidden border border-[#C49A58]/50">
        <img
          src="/images/travel-architecture.jpg"
          alt=""
          className="h-full w-full object-cover sepia-[0.25]"
        />
        <span className="absolute bottom-0.5 right-1 font-serif text-[7px] text-[#FAF3EA] drop-shadow">
          ARIA 01
        </span>
      </div>
    </div>
  );
}
