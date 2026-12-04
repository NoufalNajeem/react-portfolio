"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { PROJECTS } from "@/data/projects";
import ProjectPoster from "@/components/sections/ProjectPoster";

const CARD_WIDTH = 230; // px
const SPACING = 190; // px between card centers
const AUTOPLAY_MS = 1718; // pause 10% shorter again (orig 2100 -> 1909 -> 1718)

function signedOffset(index: number, active: number, total: number) {
  let diff = (index - active + total) % total;
  if (diff > total / 2) diff -= total;
  return diff;
}

export default function ProjectsSection() {
  const total = PROJECTS.length;
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const revealedRef = useRef(false);

  const next = useCallback(() => setActive((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setActive((i) => (i - 1 + total) % total), [total]);

  // autoplay runs continuously the whole time the section is on screen:
  // started on entering view, torn down on leaving, so it never spins in
  // the background and always resumes cleanly on scrolling back to it.
  // keyboard navigation reuses the same in-view flag.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let inView = false;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) {
        if (!intervalId) {
          intervalId = setInterval(() => {
            if (!pausedRef.current) next();
          }, AUTOPLAY_MS);
        }
      } else if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    });
    io.observe(el);

    const onKey = (e: KeyboardEvent) => {
      if (!inView) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      if (intervalId) clearInterval(intervalId);
      window.removeEventListener("keydown", onKey);
    };
  }, [next, prev]);

  // entrance reveal, once, on scroll into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealedRef.current) {
          revealedRef.current = true;
          gsap.fromTo(
            el.querySelectorAll(".projects-reveal"),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out" }
          );
        }
      },
      // see ServicesSection: a flat low threshold + rootMargin fires
      // reliably regardless of the section's own total height
      { threshold: 0, rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="portfolio-section py-12 md:py-16 xl:py-20"
    >
      {/* local neon ambient glow, same treatment as every other section */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 right-[-8%] h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-12rem] left-[-6%] h-[24rem] w-[24rem] rounded-full bg-accent-dim/40 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-6 lg:px-12">
        <div className="projects-reveal flex items-center justify-center gap-6 text-xs font-semibold uppercase tracking-[0.35em] text-foreground/50">
          <span>Selected</span>
          <span className="text-accent">Work</span>
          <span>2026</span>
        </div>
        <h2 className="projects-reveal mt-4 text-center text-3xl font-bold md:text-5xl xl:text-6xl">
          Stores I&apos;ve <span className="text-accent">shipped</span>
        </h2>
        <p className="projects-reveal mx-auto mt-4 max-w-md text-center text-sm text-foreground/60 xl:max-w-lg xl:text-base">
          A rotating look at storefronts built across the US, UAE, Saudi
          Arabia, India, and South Africa.
        </p>

        {/* designed at 420px tall, scaled via --s; outer box = scaled height
            so nothing overlaps the copy above (see ServicesSection) */}
        <div
          className="projects-reveal relative mt-6 h-[calc(420px*var(--s))] w-full select-none [--s:0.7] sm:[--s:0.88] md:mt-10 md:[--s:1] xl:mt-16 xl:[--s:1.1] 2xl:[--s:1.25]"
        >
          <div
            className="absolute left-0 top-0 h-[420px] w-full origin-top"
            style={{ perspective: "1400px", transform: "scale(var(--s))" }}
          >
          {PROJECTS.map((project, i) => {
            const offset = signedOffset(i, active, total);
            const abs = Math.abs(offset);
            const visible = abs <= 2;
            const scale = abs === 0 ? 1 : abs === 1 ? 0.8 : 0.64;
            const blur = abs === 0 ? 0 : abs === 1 ? 2 : 5;
            const grayscale = abs === 0 ? 0 : 1;
            const opacity = !visible ? 0 : abs === 0 ? 1 : abs === 1 ? 0.75 : 0.4;
            const rotateY = offset === 0 ? 0 : offset > 0 ? -18 : 18;

            return (
              <button
                key={project.id}
                type="button"
                aria-label={`Show ${project.name}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => (pausedRef.current = true)}
                onMouseLeave={() => (pausedRef.current = false)}
                className="absolute left-1/2 top-1/2 rounded-[1.75rem] shadow-2xl transition-[transform,filter,opacity] duration-[289ms] ease-out"
                style={{
                  width: CARD_WIDTH,
                  height: 340,
                  marginLeft: -CARD_WIDTH / 2,
                  marginTop: -170,
                  transform: `translateX(${offset * SPACING}px) translateZ(${
                    abs === 0 ? 0 : -80
                  }px) rotateY(${rotateY}deg) scale(${scale})`,
                  filter: `blur(${blur}px) grayscale(${grayscale})`,
                  opacity,
                  zIndex: 10 - abs,
                  pointerEvents: visible ? "auto" : "none",
                  cursor: abs === 0 ? "default" : "pointer",
                }}
              >
                <ProjectPoster project={project} active={abs === 0} />
              </button>
            );
          })}
          </div>
        </div>

        {/* controls */}
        <div className="projects-reveal mt-6 flex items-center justify-center gap-6 md:mt-8">
          <span className="btn-bob inline-block">
            <button
              type="button"
              aria-label="Previous project"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-accent hover:text-accent"
            >
              <FiChevronLeft className="h-5 w-5" />
            </button>
          </span>

          <div className="flex items-center gap-2">
            {PROJECTS.map((project, i) => (
              <button
                key={project.id}
                type="button"
                aria-label={`Go to ${project.name}`}
                onClick={() => setActive(i)}
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: i === active ? 22 : 8,
                  backgroundColor:
                    i === active ? "var(--accent)" : "rgba(245,242,243,0.25)",
                }}
              />
            ))}
          </div>

          <span className="btn-bob inline-block" style={{ animationDelay: "250ms" }}>
            <button
              type="button"
              aria-label="Next project"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-accent hover:text-accent"
            >
              <FiChevronRight className="h-5 w-5" />
            </button>
          </span>
        </div>

        {/* active project link */}
        {PROJECTS[active].url && (
          <p className="projects-reveal mt-6 text-center text-sm text-foreground/50">
            <a
              href={PROJECTS[active].url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent"
            >
              Visit {PROJECTS[active].name} ↗
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
