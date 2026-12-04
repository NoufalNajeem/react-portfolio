import type { Project } from "@/data/projects";

/** Simple, original abstract motif per project niche. No brand marks. */
function Motif({ id, accent }: { id: string; accent: string }) {
  const common = { stroke: accent, fill: "none" } as const;

  switch (id) {
    case "makesy":
      // candle flame
      return (
        <svg viewBox="0 0 200 200" className="h-28 w-28 opacity-70">
          <path
            d="M100 40c18 28 28 46 28 66a28 28 0 1 1-56 0c0-20 10-38 28-66Z"
            fill={accent}
            opacity={0.85}
          />
          <path
            d="M100 85c8 14 12 24 12 34a12 12 0 1 1-24 0c0-10 4-20 12-34Z"
            fill="#1a0e05"
          />
        </svg>
      );
    case "shedavi":
      // flowing wave (hair care)
      return (
        <svg viewBox="0 0 200 200" className="h-28 w-28 opacity-70">
          <path
            d="M20 100c20-30 40-30 60 0s40 30 60 0 40-30 40-30"
            strokeWidth={6}
            {...common}
          />
          <path
            d="M20 130c20-30 40-30 60 0s40 30 60 0 40-30 40-30"
            strokeWidth={6}
            {...common}
            opacity={0.5}
          />
        </svg>
      );
    case "napa-fragrance":
      // perfume bottle silhouette
      return (
        <svg viewBox="0 0 200 200" className="h-28 w-28 opacity-70">
          <rect x="85" y="50" width="30" height="18" rx="4" fill={accent} />
          <path
            d="M75 75h50a8 8 0 0 1 8 8v80a12 12 0 0 1-12 12H79a12 12 0 0 1-12-12V83a8 8 0 0 1 8-8Z"
            fill={accent}
            opacity={0.85}
          />
        </svg>
      );
    case "reebok-uae":
    case "reebok-ksa":
      // dynamic diagonal stripes
      return (
        <svg viewBox="0 0 200 200" className="h-32 w-32 opacity-80">
          <path d="M20 140 L90 60" strokeWidth={14} strokeLinecap="round" {...common} />
          <path d="M50 150 L120 70" strokeWidth={14} strokeLinecap="round" {...common} opacity={0.7} />
          <path d="M80 160 L150 80" strokeWidth={14} strokeLinecap="round" {...common} opacity={0.45} />
        </svg>
      );
    case "malabar":
    case "hz-jewellers":
      // faceted gem
      return (
        <svg viewBox="0 0 200 200" className="h-28 w-28 opacity-75">
          <path
            d="M60 70 L140 70 L170 100 L100 170 L30 100 Z"
            fill={accent}
            opacity={0.25}
            stroke={accent}
            strokeWidth={3}
          />
          <path d="M60 70 L100 170 M140 70 L100 170 M30 100 L170 100" stroke={accent} strokeWidth={2} opacity={0.6} />
        </svg>
      );
    case "nuova-casa":
      // leaf / home
      return (
        <svg viewBox="0 0 200 200" className="h-28 w-28 opacity-70">
          <path
            d="M100 170C60 150 40 110 60 65c20 20 70 15 80 65 6 30-10 45-40 40Z"
            fill={accent}
            opacity={0.8}
          />
          <path d="M100 170C95 140 95 100 130 70" stroke="#0c140e" strokeWidth={3} />
        </svg>
      );
    default:
      return null;
  }
}

export default function ProjectPoster({
  project,
  active,
}: {
  project: Project;
  active: boolean;
}) {
  return (
    <div
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/10 p-5 transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-[1.03]"
      style={{ background: project.gradient }}
    >
      {/* top tag */}
      <div className="flex items-center justify-between text-[0.65rem] font-semibold uppercase tracking-widest text-white/80">
        <span className="rounded-full bg-black/30 px-2.5 py-1 backdrop-blur-sm">
          {project.market}
        </span>
        <span
          className="rounded-full px-2.5 py-1 backdrop-blur-sm"
          style={{
            backgroundColor:
              project.status === "Live" ? "rgba(34,197,94,0.25)" : "rgba(255,255,255,0.15)",
            color: project.status === "Live" ? "#86efac" : "#ffffffcc",
          }}
        >
          {project.status}
        </span>
      </div>

      {/* motif, dimmer when not the active card */}
      <div
        className="flex flex-1 items-center justify-center transition-[opacity,transform] duration-500 group-hover:scale-110"
        style={{ opacity: active ? 1 : 0.6 }}
      >
        <Motif id={project.id} accent={project.accent} />
      </div>

      {/* title block */}
      <div>
        <h3 className="text-2xl font-bold leading-tight text-white drop-shadow-sm">
          {project.name}
        </h3>
        {project.subtitle && (
          <p className="text-sm text-white/70">{project.subtitle}</p>
        )}
        <p className="mt-2 text-xs text-white/60">{project.descriptor}</p>
      </div>
    </div>
  );
}
