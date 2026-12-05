"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import gsap from "gsap";
import { FiPause, FiPlay } from "react-icons/fi";
import { SKILLS, type Skill, type SkillRing } from "@/data/skills";
import SkillCard from "@/components/sections/SkillCard";

type RingConfig = {
  key: Exclude<SkillRing, "core">;
  label: string;
  ratio: number;
  tilt: number;
  speed: number;
  accent: string;
};

const ORBIT_RINGS: RingConfig[] = [
  {
    key: "inner",
    label: "Frontend & Extensions",
    ratio: 0.46,
    tilt: -0.14,
    speed: 0.28,
    accent: "#61DAFB",
  },
  {
    key: "middle",
    label: "Backend & APIs",
    ratio: 0.73,
    tilt: 0.1,
    speed: -0.18,
    accent: "#E10098",
  },
  {
    key: "outer",
    label: "Data & Workflow",
    ratio: 1,
    tilt: -0.06,
    speed: 0.12,
    accent: "#FF6C37",
  },
];

const RING_LABELS: Record<SkillRing, string> = {
  core: "Shopify Core",
  inner: "Frontend & Extensions",
  middle: "Backend & APIs",
  outer: "Data & Workflow",
};

const r2 = (n: number) => Math.round(n * 100) / 100;

function ellipsePoint(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  tilt: number,
  angle: number
) {
  const lx = rx * Math.cos(angle);
  const ly = ry * Math.sin(angle);
  return {
    x: r2(cx + lx * Math.cos(tilt) - ly * Math.sin(tilt)),
    y: r2(cy + lx * Math.sin(tilt) + ly * Math.cos(tilt)),
  };
}

function getRingMetrics(w: number, h: number) {
  const cx = w / 2;
  const cy = h / 2;
  const isMobile = w < 640;
  const maxRx = Math.max(148, Math.min(w * (isMobile ? 0.465 : 0.465), 572));
  const maxRy = Math.max(155, Math.min(h * (isMobile ? 0.43 : 0.41), 275));
  const coreSpread = w < 480 ? 25 : w < 768 ? 36 : w < 1024 ? 46 : 54;
  return { cx, cy, maxRx, maxRy, coreSpread };
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const revealedRef = useRef(false);

  const [stageSize, setStageSize] = useState({ w: 1120, h: 660 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [activeRing, setActiveRing] = useState<SkillRing | null>(null);
  const [manualPaused, setManualPaused] = useState(false);

  const nodeEls = useRef<Record<string, HTMLButtonElement | null>>({});
  const lineEls = useRef<Record<string, SVGLineElement | null>>({});
  const timeRef = useRef(0);
  const inViewRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const activeId = pinnedId ?? hoveredId;

  const skillById = useMemo(() => {
    const map: Record<string, Skill> = {};
    for (const s of SKILLS) map[s.id] = s;
    return map;
  }, []);

  const ringGroups = useMemo(() => {
    return {
      core: SKILLS.filter((s) => s.ring === "core"),
      inner: SKILLS.filter((s) => s.ring === "inner"),
      middle: SKILLS.filter((s) => s.ring === "middle"),
      outer: SKILLS.filter((s) => s.ring === "outer"),
    };
  }, []);

  const activeSkill = activeId ? skillById[activeId] : null;

  const computePositions = useCallback(
    (t: number, size: { w: number; h: number }) => {
      const { cx, cy, maxRx, maxRy, coreSpread } = getRingMetrics(size.w, size.h);
      const result: Record<string, { x: number; y: number; scale: number; z: number }> = {};

      ringGroups.core.forEach((s, ci) => {
        const dir = ci === 0 ? -1 : 1;
        const bob = Math.sin(t * 1.4 + ci * Math.PI) * 4;
        result[s.id] = {
          x: r2(cx + dir * coreSpread),
          y: r2(cy + bob),
          scale: 1,
          z: 40,
        };
      });

      ORBIT_RINGS.forEach((ring) => {
        const nodes = ringGroups[ring.key];
        const rx = maxRx * ring.ratio;
        const ry = maxRy * ring.ratio;
        nodes.forEach((s, ni) => {
          const baseAngle = (ni / nodes.length) * Math.PI * 2;
          const angle = baseAngle + t * ring.speed;
          const pt = ellipsePoint(cx, cy, rx, ry, ring.tilt, angle);
          const depth = r2(0.9 + 0.14 * Math.sin(angle));
          result[s.id] = {
            x: pt.x,
            y: pt.y,
            scale: depth,
            z: Math.round(20 + 15 * Math.sin(angle)),
          };
        });
      });

      return result;
    },
    [ringGroups]
  );

  // Measure responsive stage width/height
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  // GSAP entrance reveal + track viewport visibility + reduced motion
  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !revealedRef.current) {
          revealedRef.current = true;
          gsap.fromTo(
            el.querySelectorAll(".skills-reveal"),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out" }
          );
        }
      },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);

    return () => io.disconnect();
  }, []);

  // 60fps orbital motion via direct DOM transforms (zero React re-renders per frame)
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const applyFrame = (t: number) => {
      const pos = computePositions(t, stageSize);

      for (const s of SKILLS) {
        const el = nodeEls.current[s.id];
        const p = pos[s.id];
        if (!el || !p) continue;
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${p.scale})`;
        el.style.zIndex = String(s.id === activeId ? 60 : p.z);
      }

      if (activeSkill) {
        const origin = pos[activeSkill.id];
        activeSkill.pairs.forEach((pid) => {
          const line = lineEls.current[pid];
          const target = pos[pid];
          if (!line || !origin || !target) return;
          line.setAttribute("x1", String(origin.x));
          line.setAttribute("y1", String(origin.y));
          line.setAttribute("x2", String(target.x));
          line.setAttribute("y2", String(target.y));
        });
      }
    };

    applyFrame(timeRef.current);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const isPaused =
        manualPaused ||
        Boolean(activeId) ||
        Boolean(activeRing) ||
        !inViewRef.current ||
        reducedMotionRef.current;

      if (!isPaused) {
        timeRef.current += dt;
      }

      applyFrame(timeRef.current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeId, activeRing, activeSkill, computePositions, manualPaused, stageSize]);

  const initialPositions = useMemo(
    () => computePositions(0, stageSize),
    [computePositions, stageSize]
  );

  const metrics = useMemo(
    () => getRingMetrics(stageSize.w, stageSize.h),
    [stageSize]
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="portfolio-section py-12 md:py-16 xl:py-20"
    >
      {/* local neon ambient glow, same treatment as every other section */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 right-[-8%] h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-12rem] left-[-6%] h-[24rem] w-[24rem] rounded-full bg-accent-dim/40 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-6 lg:px-12">
        <h2 className="skills-reveal text-3xl font-bold md:text-5xl xl:text-6xl">
          <span className="text-accent">Skills</span> &amp; tools
        </h2>
        <p className="skills-reveal mt-4 max-w-xl text-foreground/60 xl:max-w-2xl xl:text-lg">
          Shopify and Liquid at the core, a React / Node toolbox for apps and
          extensions, and the backend, database and workflow tools that hold
          a project together end to end.
        </p>

        {/* Controls & Ring Legend */}
        <div className="skills-reveal mt-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: "core", label: "Shopify Core", color: "#95BF47" },
                { key: "inner", label: "Frontend & Extensions", color: "#61DAFB" },
                { key: "middle", label: "Backend & APIs", color: "#E10098" },
                { key: "outer", label: "Data & Workflow", color: "#FF6C37" },
              ] as const
            ).map((item) => {
              const selected = activeRing === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onMouseEnter={() => setActiveRing(item.key)}
                  onMouseLeave={() => setActiveRing(null)}
                  onClick={() =>
                    setActiveRing((prev) => (prev === item.key ? null : item.key))
                  }
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors"
                  style={{
                    borderColor: selected ? item.color : "rgba(245,242,243,0.14)",
                    backgroundColor: selected
                      ? `${item.color}24`
                      : "rgba(20,13,18,0.65)",
                    color: selected ? "#ffffff" : "rgba(245,242,243,0.75)",
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setManualPaused((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:border-accent hover:text-foreground"
          >
            {manualPaused ? (
              <>
                <FiPlay className="h-3.5 w-3.5" aria-hidden />
                Resume orbits
              </>
            ) : (
              <>
                <FiPause className="h-3.5 w-3.5" aria-hidden />
                Pause orbits
              </>
            )}
          </button>
        </div>

        {/* Stack Solar System Stage */}
        <div
          ref={stageRef}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPinnedId(null);
          }}
          className="skills-reveal relative mx-auto mt-6 h-[460px] w-full max-w-[1400px] sm:h-[500px] md:h-[540px] lg:h-[600px] xl:h-[660px] 2xl:h-[700px]"
        >
          {/* Central core ambient aura */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-48 sm:w-48 lg:h-64 lg:w-64"
            style={{
              background:
                "radial-gradient(circle, rgba(149,191,71,0.32) 0%, rgba(226,20,86,0.12) 60%, transparent 100%)",
            }}
          />

          {/* Orbital ellipses + interactive pairing lines */}
          <svg
            width={stageSize.w}
            height={stageSize.h}
            viewBox={`0 0 ${stageSize.w} ${stageSize.h}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {ORBIT_RINGS.map((ring) => {
              const rx = r2(metrics.maxRx * ring.ratio);
              const ry = r2(metrics.maxRy * ring.ratio);
              const isHighlighted =
                activeRing === ring.key ||
                (activeSkill && activeSkill.ring === ring.key);
              const deg = r2((ring.tilt * 180) / Math.PI);

              return (
                <ellipse
                  key={ring.key}
                  cx={metrics.cx}
                  cy={metrics.cy}
                  rx={rx}
                  ry={ry}
                  transform={`rotate(${deg} ${metrics.cx} ${metrics.cy})`}
                  fill="none"
                  stroke={
                    isHighlighted ? ring.accent : "rgba(245, 242, 243, 0.14)"
                  }
                  strokeOpacity={isHighlighted ? 0.65 : 1}
                  strokeWidth={isHighlighted ? 1.8 : 1.1}
                  strokeDasharray="5 6"
                  style={{ transition: "stroke 250ms ease, stroke-width 250ms ease" }}
                />
              );
            })}

            {/* Connection lines from active skill to its paired skills */}
            {activeSkill &&
              activeSkill.pairs.map((pid) => {
                const origin = initialPositions[activeSkill.id];
                const target = initialPositions[pid];
                if (!origin || !target) return null;
                return (
                  <line
                    key={`${activeSkill.id}-${pid}`}
                    ref={(el) => {
                      lineEls.current[pid] = el;
                    }}
                    x1={origin.x}
                    y1={origin.y}
                    x2={target.x}
                    y2={target.y}
                    stroke={activeSkill.color}
                    strokeOpacity={0.72}
                    strokeWidth={2}
                    strokeLinecap="round"
                  />
                );
              })}
          </svg>

          {/* Skill planet orbs (icon inside circle, label below) */}
          {SKILLS.map((skill) => {
            const p = initialPositions[skill.id];
            const isCore = skill.ring === "core";
            const isActive = activeId === skill.id;
            const isPaired = Boolean(
              activeSkill && activeSkill.pairs.includes(skill.id)
            );
            const inActiveRing = activeRing === skill.ring;
            const isDimmed =
              (Boolean(activeId) && !isActive && !isPaired) ||
              (!activeId && Boolean(activeRing) && !inActiveRing);

            const initStyle: CSSProperties = p
              ? {
                  transform: `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${p.scale})`,
                  zIndex: isActive ? 60 : p.z,
                }
              : {};

            return (
              <button
                key={skill.id}
                ref={(el) => {
                  nodeEls.current[skill.id] = el;
                }}
                type="button"
                aria-label={`${skill.name} — ${RING_LABELS[skill.ring]}`}
                aria-pressed={pinnedId === skill.id}
                onMouseEnter={() => setHoveredId(skill.id)}
                onMouseLeave={() =>
                  setHoveredId((prev) => (prev === skill.id ? null : prev))
                }
                onFocus={() => setHoveredId(skill.id)}
                onBlur={() =>
                  setHoveredId((prev) => (prev === skill.id ? null : prev))
                }
                onClick={(e) => {
                  e.stopPropagation();
                  setPinnedId((prev) => (prev === skill.id ? null : skill.id));
                }}
                className="absolute left-0 top-0 cursor-pointer focus:outline-none"
                style={initStyle}
              >
                <SkillCard
                  skill={skill}
                  isCore={isCore}
                  isActive={isActive}
                  isPaired={isPaired || inActiveRing}
                  isDimmed={isDimmed}
                />
              </button>
            );
          })}
        </div>

        {/* Live Stack Pairing Readout */}
        <div className="skills-reveal mx-auto mt-4 flex min-h-[2.75rem] max-w-2xl items-center justify-center rounded-full border border-border bg-surface/75 px-4 py-2 text-center text-xs sm:text-sm backdrop-blur-md">
          {activeSkill ? (
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <span className="font-semibold" style={{ color: activeSkill.color }}>
                {activeSkill.name}
              </span>
              <span className="text-foreground/45">·</span>
              <span className="text-foreground/65">
                {RING_LABELS[activeSkill.ring]}
              </span>
              <span className="text-foreground/45">→</span>
              <span className="text-foreground/85">
                Pairs with{" "}
                {activeSkill.pairs
                  .map((pid) => skillById[pid]?.name ?? pid)
                  .join(", ")}
              </span>
            </div>
          ) : (
            <span className="text-foreground/55">
              Hover or tap any orbiting skill to pause and trace its paired stack
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
