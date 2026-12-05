"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  FiArrowUpRight,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
} from "react-icons/fi";
import { PROJECTS } from "@/data/projects";
import ProjectPoster from "@/components/sections/ProjectPoster";

const SLIDE_AUTOPLAY_MS = 2800;

export default function ProjectsSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [listExpanded, setListExpanded] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const revealedRef = useRef(false);

  const current = PROJECTS[selectedIdx];
  const screens = current.screens ?? [];
  const hasScreens = screens.length > 0;
  const activeSlide = hasScreens ? slideIdx % screens.length : 0;

  const selectProject = useCallback((idx: number) => {
    setSelectedIdx(idx);
    setSlideIdx(0);
  }, []);

  const nextSlide = useCallback(() => {
    if (screens.length <= 1) return;
    setSlideIdx((i) => (i + 1) % screens.length);
  }, [screens.length]);

  const prevSlide = useCallback(() => {
    if (screens.length <= 1) return;
    setSlideIdx((i) => (i - 1 + screens.length) % screens.length);
  }, [screens.length]);

  // Entrance reveal & viewport visibility tracking
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);

        if (entry.isIntersecting && !revealedRef.current) {
          revealedRef.current = true;
          gsap.fromTo(
            el.querySelectorAll(".projects-reveal"),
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

  // Auto-cycle Homepage -> PLP -> PDP screenshots while in view & not hovered
  useEffect(() => {
    if (!inView || hovered || screens.length <= 1) return;

    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % screens.length);
    }, SLIDE_AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [hovered, inView, screens.length]);

  // Keyboard arrow navigation between store views when section is visible
  useEffect(() => {
    if (!inView) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView, nextSlide, prevSlide]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="portfolio-section pt-10 pb-5 md:py-16 xl:py-20"
    >
      {/* local neon ambient glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 right-[-8%] h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-12rem] left-[-6%] h-[24rem] w-[24rem] rounded-full bg-accent-dim/40 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-6 lg:px-12">
        <div className="projects-reveal max-w-2xl">
          <p className="text-xs uppercase tracking-[0.25em] text-accent-soft/80">
            Selected work · 2026
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-5xl xl:text-6xl">
            Stores I&apos;ve <span className="text-accent">shipped</span>
          </h2>
          <p className="mt-4 text-foreground/60 xl:text-lg">
            A spotlight on storefronts built across the US, UAE, Saudi Arabia,
            India, and South Africa.
          </p>
        </div>

        {/* Editorial Split Spotlight */}
        <div className="projects-reveal mt-6 grid grid-cols-1 items-stretch gap-4 sm:gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column on desktop, Bottom scrollable list on mobile */}
          <div className="order-2 flex flex-col lg:order-1 lg:col-span-5">
            <div className="mb-2 flex items-center justify-between px-1 lg:hidden">
              <span className="text-xs text-foreground/55">
                {listExpanded
                  ? `Showing all ${PROJECTS.length} stores`
                  : `Scroll to see all ${PROJECTS.length} stores`}
              </span>
              <button
                type="button"
                aria-expanded={listExpanded}
                onClick={() => setListExpanded((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-foreground/80 transition-colors hover:border-accent/50 hover:text-white"
              >
                {listExpanded ? "Collapse" : "Show all"}
                {listExpanded ? (
                  <FiChevronUp className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <FiChevronDown className="h-3.5 w-3.5" aria-hidden />
                )}
              </button>
            </div>

            <div
              className={`flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/25 p-2 lg:max-h-none lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 ${
                listExpanded
                  ? "max-h-none overflow-visible"
                  : "max-h-[215px] overflow-y-auto overscroll-contain sm:max-h-[245px]"
              }`}
            >
            {PROJECTS.map((project, idx) => {
              const isSelected = idx === selectedIdx;
              const isLive = project.status === "Live";

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => selectProject(idx)}
                  className="group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-200 xl:px-5 xl:py-3.5"
                  style={{
                    borderColor: isSelected
                      ? `${project.logoColor}5c`
                      : "rgba(245, 242, 243, 0.08)",
                    backgroundColor: isSelected
                      ? `${project.logoColor}12`
                      : "rgba(20, 13, 18, 0.55)",
                    boxShadow: isSelected
                      ? `0 0 24px -14px ${project.logoColor}55`
                      : "none",
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className="font-mono text-xs font-semibold transition-colors"
                      style={{
                        color: isSelected
                          ? project.logoColor
                          : "rgba(245, 242, 243, 0.35)",
                      }}
                    >
                      0{idx + 1}
                    </span>

                    <div className="min-w-0">
                      <div
                        className="truncate text-sm font-bold tracking-tight sm:text-base xl:text-lg"
                        style={{ color: project.logoColor }}
                      >
                        {project.name}
                      </div>
                      <div className="truncate text-xs text-foreground/55">
                        {project.market}
                      </div>
                    </div>
                  </div>

                  <span
                    className="shrink-0 rounded-full border px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider"
                    style={{
                      backgroundColor: isLive
                        ? "rgba(34, 197, 94, 0.16)"
                        : "rgba(255, 255, 255, 0.06)",
                      borderColor: isLive
                        ? "rgba(134, 239, 172, 0.35)"
                        : "rgba(255, 255, 255, 0.14)",
                      color: isLive ? "#86efac" : "rgba(245, 242, 243, 0.72)",
                    }}
                  >
                    {project.status}
                  </span>
                </button>
              );
            })}
            </div>
          </div>

          {/* Right Column on desktop, Top preview card on mobile */}
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="order-1 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border bg-surface/70 p-4 backdrop-blur-xl sm:p-6 lg:order-2 lg:col-span-7"
            style={{
              borderColor: `${current.logoColor}33`,
              boxShadow: `0 0 48px -26px ${current.logoColor}44, inset 0 1px 0 rgba(255,255,255,0.08)`,
            }}
          >
            {/* Top Bar: Domain + Homepage / PLP / PDP Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-mono text-white/75">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: current.logoColor }}
                />
                <span className="truncate">
                  {current.url
                    ? current.url.replace(/^https?:\/\//, "")
                    : `${current.name.toLowerCase().replace(/\s+/g, "")} · In Progress`}
                </span>
              </div>

              {hasScreens && (
                <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/40 p-1">
                  {screens.map((screen, idx) => {
                    const isAct = idx === activeSlide;
                    return (
                      <button
                        key={screen.label}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        className="rounded-full px-3 py-1 text-xs font-semibold transition-colors"
                        style={{
                          backgroundColor: isAct
                            ? current.logoColor
                            : "transparent",
                          color: isAct ? "#0a0609" : "rgba(255, 255, 255, 0.65)",
                        }}
                      >
                        {screen.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Screenshot Carousel Stage */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d090f]">
              {hasScreens ? (
                <>
                  {screens.map((screen, idx) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={`${current.id}-${screen.label}`}
                      src={screen.src}
                      alt={`${current.name} — ${screen.label}`}
                      className="absolute inset-0 h-full w-full object-contain bg-white/95 transition-opacity duration-500"
                      style={{
                        opacity: idx === activeSlide ? 1 : 0,
                        pointerEvents: idx === activeSlide ? "auto" : "none",
                      }}
                    />
                  ))}

                  {/* Carousel Prev / Next Overlay Controls */}
                  {screens.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous store screen"
                        onClick={prevSlide}
                        className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-transform hover:scale-110"
                      >
                        <FiChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next store screen"
                        onClick={nextSlide}
                        className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-transform hover:scale-110"
                      >
                        <FiChevronRight className="h-4 w-4" />
                      </button>

                      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1.5 backdrop-blur-md">
                        {screens.map((screen, idx) => (
                          <button
                            key={screen.label}
                            type="button"
                            aria-label={`View ${screen.label}`}
                            onClick={() => setSlideIdx(idx)}
                            className="h-1.5 rounded-full transition-all"
                            style={{
                              width: idx === activeSlide ? 18 : 6,
                              backgroundColor:
                                idx === activeSlide
                                  ? current.logoColor
                                  : "rgba(255,255,255,0.4)",
                            }}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="h-full w-full">
                  <ProjectPoster project={current} active />
                </div>
              )}
            </div>

            {/* Short Description of the Store + Role + CTA */}
            <div className="mt-5 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3
                    className="text-xl font-bold tracking-tight sm:text-2xl"
                    style={{ color: current.logoColor }}
                  >
                    {current.name}
                  </h3>
                  {current.subtitle && (
                    <span className="text-xs text-foreground/55 sm:text-sm">
                      {current.subtitle}
                    </span>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-foreground/80">
                  {current.storeSummary}
                </p>

                <p className="text-xs font-medium text-foreground/55">
                  Work: <span className="text-foreground/80">{current.descriptor}</span>
                </p>
              </div>

              {current.url && (
                <a
                  href={current.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0a0609] transition-transform hover:scale-105"
                  style={{ backgroundColor: current.logoColor }}
                >
                  Visit Store
                  <FiArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
