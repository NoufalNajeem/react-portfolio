import type { Skill } from "@/data/skills";

// one reusable jigsaw-piece outline: a tab bump on the top edge and a
// matching notch on the bottom edge, so every tile reads as a puzzle piece
// while it tumbles.
const VIEWBOX = "-12 -18 124 124";
const PUZZLE_PATH =
  "M10,10 L38,10 C38,10 34,-6 50,-6 C66,-6 62,10 62,10 L90,10 L90,90 L62,90 C62,90 66,74 50,74 C34,74 38,90 38,90 L10,90 Z";

export default function SkillCard({ skill }: { skill: Skill }) {
  const Icon = skill.icon;

  return (
    <div className="relative h-28 w-28 md:h-32 md:w-32 xl:h-36 xl:w-36 2xl:h-40 2xl:w-40">
      <svg
        viewBox={VIEWBOX}
        className="absolute inset-0 h-full w-full"
        style={{ filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.55))" }}
      >
        <defs>
          <linearGradient id={`skill-grad-${skill.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={skill.color} stopOpacity={0.38} />
            <stop offset="100%" stopColor="#0a0609" stopOpacity={0.94} />
          </linearGradient>
        </defs>
        <path
          d={PUZZLE_PATH}
          fill={`url(#skill-grad-${skill.id})`}
          stroke={`${skill.color}73`}
          strokeWidth={1.5}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-3 pt-2 text-center">
        <Icon className="h-7 w-7 md:h-8 md:w-8 xl:h-9 xl:w-9" style={{ color: skill.color }} />
        <span className="text-xs font-medium leading-tight text-foreground/90 md:text-sm xl:text-base">
          {skill.name}
        </span>
      </div>
    </div>
  );
}
