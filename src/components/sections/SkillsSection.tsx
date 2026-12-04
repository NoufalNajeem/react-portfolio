"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { SKILLS } from "@/data/skills";
import SkillCard from "@/components/sections/SkillCard";

// a deterministic (not Math.random) generator, so the server-rendered and
// client-rendered markup match: every card gets its own stable "how it
// tumbles in" without a hydration mismatch.
function seededRandom(seed: number) {
  const x = Math.sin(seed * 999.233) * 10000;
  return x - Math.floor(x);
}
// rounded to 2 decimals: a raw float here (e.g. -82.29065103263565) gets
// written into the server HTML's style attribute at full precision, but
// the browser's CSS parser re-serializes it at lower precision once
// hydration reads it back, so React sees the two strings as a mismatch.
// Keeping every generated number short-and-exact sidesteps that entirely.
function rangeFor(seed: number, min: number, max: number) {
  const v = min + seededRandom(seed) * (max - min);
  return Math.round(v * 100) / 100;
}

type FallState = {
  startX: number;
  startY: number;
  rotX: number;
  rotY: number;
  rotZStart: number;
  scaleStart: number;
  rotZEnd: number;
  delayMs: number;
  floatDelayMs: number;
  floatDurationMs: number;
  floatY: number;
  floatRot: number;
};

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [landed, setLanded] = useState(false);
  const landTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // which SKILLS index currently occupies each slot - the slot itself (and
  // its fall/float animation below) never moves, only the skill shown in
  // it, so "catching" a card just swaps its content out from under the
  // cursor instead of animating a card across the grid
  const [order, setOrder] = useState<number[]>(() => SKILLS.map((_, i) => i));
  const [flashSlots, setFlashSlots] = useState<Record<number, boolean>>({});
  const lastSwapRef = useRef(0);
  const flashTimers = useRef<Record<number, ReturnType<typeof setTimeout>>>({});

  const dodge = (slot: number) => {
    const now = Date.now();
    // a short cooldown so one swap doesn't immediately chain into another
    // as the cursor lands on whatever just appeared underneath it
    if (now - lastSwapRef.current < 500) return;
    lastSwapRef.current = now;

    const total = SKILLS.length;
    let other = Math.floor(Math.random() * total);
    while (other === slot && total > 1) {
      other = Math.floor(Math.random() * total);
    }
    const targetOther = other;

    setOrder((prev) => {
      const next = [...prev];
      const tmp = next[slot];
      next[slot] = next[targetOther];
      next[targetOther] = tmp;
      return next;
    });

    setFlashSlots((f) => ({ ...f, [slot]: true, [targetOther]: true }));
    [slot, targetOther].forEach((s) => {
      if (flashTimers.current[s]) clearTimeout(flashTimers.current[s]);
      flashTimers.current[s] = setTimeout(() => {
        setFlashSlots((f) => {
          const copy = { ...f };
          delete copy[s];
          return copy;
        });
      }, 450);
    });
  };

  useEffect(() => {
    const timers = flashTimers.current;
    return () => {
      Object.values(timers).forEach(clearTimeout);
    };
  }, []);

  // one randomized fall per card: where it drops in from, how it tumbles
  // (rotateX/Y/Z), how out-of-focus it starts, and a slight stagger delay
  const falls = useMemo<FallState[]>(
    () =>
      SKILLS.map((_, i) => ({
        startX: rangeFor(i * 3 + 1, -170, 170),
        startY: rangeFor(i * 3 + 2, -540, -720),
        rotX: rangeFor(i * 5 + 1, -55, 55),
        rotY: rangeFor(i * 5 + 2, -85, 85),
        rotZStart: rangeFor(i * 5 + 3, -45, 45),
        scaleStart: rangeFor(i * 5 + 4, 0.55, 0.85),
        rotZEnd: rangeFor(i * 7 + 1, -6, 6),
        delayMs: i * 85 + rangeFor(i * 7 + 2, -30, 30),
        // each card floats on its own independent cycle once landed, so
        // the whole grid never bobs in unison
        floatDelayMs: rangeFor(i * 11 + 1, 0, 1200),
        floatDurationMs: rangeFor(i * 11 + 2, 2800, 4200),
        floatY: rangeFor(i * 11 + 3, 7, 13),
        floatRot: rangeFor(i * 11 + 4, -2.5, 2.5),
      })),
    []
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.fromTo(
            el.querySelectorAll(".skills-reveal"),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out" }
          );
          // let the heading settle first, then drop the puzzle pieces
          if (landTimer.current) clearTimeout(landTimer.current);
          landTimer.current = setTimeout(() => setLanded(true), 300);
        } else {
          // reset while off screen so the whole fall replays, from the
          // top, the next time this section scrolls back into view
          if (landTimer.current) clearTimeout(landTimer.current);
          setLanded(false);
        }
      },
      // see ServicesSection: a flat low threshold + rootMargin fires
      // reliably regardless of the section's own total height
      { threshold: 0, rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (landTimer.current) clearTimeout(landTimer.current);
    };
  }, []);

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

        <div
          className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-16 md:gap-x-10 md:mt-16 md:gap-y-20 xl:gap-x-14 xl:gap-y-24"
          style={{ perspective: "1400px" }}
        >
          {order.map((skillIdx, i) => {
            const skill = SKILLS[skillIdx];
            const f = falls[i];
            const delay = Math.max(f.delayMs, 0);
            const transition = `transform 1150ms cubic-bezier(0.34,1.56,0.64,1) ${delay}ms, opacity 650ms ease-out ${delay}ms, filter 900ms ease-out ${delay}ms`;

            const style: CSSProperties = landed
              ? {
                  transition,
                  transform: `translate(0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(${f.rotZEnd}deg) scale(1)`,
                  opacity: 1,
                  filter: "blur(0px)",
                }
              : {
                  transition,
                  transform: `translate(${f.startX}px, ${f.startY}px) rotateX(${f.rotX}deg) rotateY(${f.rotY}deg) rotateZ(${f.rotZStart}deg) scale(${f.scaleStart})`,
                  opacity: 0,
                  filter: "blur(10px)",
                };

            // the fall/landing transform lives on this outer element; once
            // landed, an inner wrapper takes over with its own gentle,
            // infinitely-looping float so the grid doesn't sit dead still
            const floatStyle: CSSProperties = {
              animationDelay: `${f.floatDelayMs}ms`,
              animationDuration: `${f.floatDurationMs}ms`,
              ["--float-y" as string]: `${f.floatY}px`,
              ["--float-rot" as string]: `${f.floatRot}deg`,
            };

            // "untouchable": the instant the cursor reaches a card it
            // trades places (identity-wise) with a random other slot, so
            // you can never actually settle a hover on the one you meant
            // to touch. The outer div's fall/float transform stays put on
            // its slot - only which skill renders there changes - so the
            // continuous floating motion never stops, on this card or any
            // other, it just keeps floating as a different skill.
            const justSwapped = Boolean(flashSlots[i]);

            return (
              <div
                key={i}
                className="flex justify-center"
                style={style}
                onMouseEnter={() => dodge(i)}
              >
                <div
                  className={`${landed ? "skill-float" : ""} ${justSwapped ? "skill-swap-flash" : ""}`.trim() || undefined}
                  style={landed ? floatStyle : undefined}
                >
                  <SkillCard skill={skill} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
