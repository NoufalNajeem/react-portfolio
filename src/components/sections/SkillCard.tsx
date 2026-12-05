import type { Skill } from "@/data/skills";

type SkillCardProps = {
  skill: Skill;
  isCore?: boolean;
  isActive?: boolean;
  isPaired?: boolean;
  isDimmed?: boolean;
};

/**
 * Circular frosted-glass planet/orb for the Stack Solar System:
 * displays only the skill's icon inside the glowing circle and its
 * name cleanly underneath.
 */
export default function SkillCard({
  skill,
  isCore = false,
  isActive = false,
  isPaired = false,
  isDimmed = false,
}: SkillCardProps) {
  const Icon = skill.icon;
  const highlighted = isActive || isPaired;

  const orbSize = isCore
    ? "h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-20 lg:w-20 xl:h-[5.25rem] xl:w-[5.25rem]"
    : "h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16 xl:h-[4.25rem] xl:w-[4.25rem]";

  const iconSize = isCore
    ? "h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 lg:h-9 lg:w-9 xl:h-10 xl:w-10"
    : "h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 lg:h-7 lg:w-7 xl:h-8 xl:w-8";

  return (
    <div
      className="group relative flex flex-col items-center select-none transition-opacity duration-300"
      style={{ opacity: isDimmed ? 0.28 : 1 }}
    >
      {/* Circular glass orb with ONLY the icon inside */}
      <div
        className={`relative flex items-center justify-center rounded-full border backdrop-blur-md transition-transform duration-300 ${orbSize} ${
          isActive ? "scale-125" : isPaired ? "scale-110" : "group-hover:scale-115"
        }`}
        style={{
          background: highlighted
            ? `radial-gradient(circle at 30% 30%, ${skill.color}42 0%, rgba(18, 11, 18, 0.92) 78%)`
            : `radial-gradient(circle at 30% 30%, ${skill.color}26 0%, rgba(14, 9, 14, 0.88) 78%)`,
          borderColor: highlighted ? skill.color : `${skill.color}66`,
          boxShadow: isActive
            ? `0 0 28px ${skill.color}88, inset 0 1px 0 rgba(255,255,255,0.28)`
            : isPaired
              ? `0 0 18px ${skill.color}55, inset 0 1px 0 rgba(255,255,255,0.2)`
              : isCore
                ? `0 0 22px ${skill.color}44, inset 0 1px 0 rgba(255,255,255,0.18)`
                : "0 10px 22px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.14)",
        }}
      >
        {/* Top glass specular highlight */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 48%)",
          }}
        />
        <Icon className={`relative ${iconSize}`} style={{ color: skill.color }} aria-hidden />
      </div>

      {/* Skill label neatly below the circle */}
      <span
        className={`mt-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] sm:text-xs lg:text-sm font-medium leading-none tracking-tight transition-colors duration-200 ${
          isActive
            ? "bg-black/75 text-white shadow-sm"
            : "bg-black/45 text-foreground/85"
        }`}
      >
        {skill.name}
      </span>
    </div>
  );
}
