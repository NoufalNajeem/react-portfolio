"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { APPS } from "@/data/apps";
import AppCard from "@/components/sections/AppCard";

const TOTAL = APPS.length;
const VISIBLE_STEPS = 7; // how many trail positions besides the active one
const HOLD_MS = 1800;
const POP_MS = 600;

function forwardOffset(index: number, active: number) {
  return (index - active + TOTAL) % TOTAL;
}

// cards trail away from the active slot along a curved arc (rounder and
// more pronounced than a straight diagonal line) so the stack behind the
// front card reads as a curvy, almost circular queue
const ARC_ANGLE_STEP = 22; // degrees swept per trailing step
const ARC_RADIUS = 280; // px

// rounded to 2 decimals before it reaches a style string: a raw
// Math.sin/cos result has 15+ decimal digits, and the browser's CSS
// parser re-serializes that at lower precision once hydration reads it
// back, which React reports as a (harmless but noisy) hydration mismatch.
const r2 = (n: number) => Math.round(n * 100) / 100;

function slotFor(s: number) {
  const angle = (s * ARC_ANGLE_STEP * Math.PI) / 180;
  return {
    x: r2(ARC_RADIUS * (Math.cos(angle) - 1)),
    y: r2(-ARC_RADIUS * Math.sin(angle) * 0.85),
    scale: r2(Math.max(1 - s * 0.11, 0.22)),
    rotate: r2(-s * ARC_ANGLE_STEP * 0.4),
    rotateY: -s * 4,
    opacity: r2(Math.max(1 - s * 0.13, 0)),
    blur: r2(s * 0.55),
    z: 100 - s,
  };
}

const HIDDEN = { ...slotFor(VISIBLE_STEPS), opacity: 0 };
// where the active card flips to on its way out: the same curve the trail
// already follows, a notch past the last visible step, so it reads as
// flipping over and rejoining the back of the queue rather than vanishing
const FLIP_TARGET = slotFor(VISIBLE_STEPS + 1);

export default function AppsSection() {
  const [active, setActive] = useState(0);
  const [popping, setPopping] = useState(false);
  const [inView, setInView] = useState(false);
  const [mouseHovered, setMouseHovered] = useState(false);
  const [touchHeld, setTouchHeld] = useState(false);

  const paused = mouseHovered || touchHeld;
  const sectionRef = useRef<HTMLDivElement>(null);
  const revealedRef = useRef(false);

  const bringToFront = useCallback((idx: number) => {
    setMouseHovered(false);
    setTouchHeld(false);
    setPopping(false);
    setActive(idx);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);

        if (entry.isIntersecting && !revealedRef.current) {
          revealedRef.current = true;
          gsap.fromTo(
            el.querySelectorAll(".apps-reveal"),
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

  // Ensure touch hold always releases when the finger lifts or moves off
  useEffect(() => {
    if (!touchHeld) return;
    const release = () => setTouchHeld(false);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("touchend", release);
    window.addEventListener("touchcancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("touchend", release);
      window.removeEventListener("touchcancel", release);
    };
  }, [touchHeld]);

  // Autoplay cycle: pause when off-screen, hovered, or held by touch
  useEffect(() => {
    if (!inView) return;

    if (!popping) {
      if (paused) return;
      const hold = setTimeout(() => {
        setPopping(true);
      }, HOLD_MS);
      return () => clearTimeout(hold);
    }

    const pop = setTimeout(() => {
      setActive((i) => (i + 1) % TOTAL);
      setPopping(false);
    }, POP_MS);
    return () => clearTimeout(pop);
  }, [inView, paused, popping]);

  return (
    <section
      id="apps"
      ref={sectionRef}
      className="portfolio-section pt-5 pb-10 md:py-16 xl:py-20"
    >
      {/* local neon ambient glow, same treatment as every other section */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-[-8%] h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-12rem] right-[-6%] h-[24rem] w-[24rem] rounded-full bg-accent-dim/40 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-6 lg:px-12">
        <h2 className="apps-reveal text-3xl font-bold md:text-5xl xl:text-6xl">
          Apps I&apos;ve <span className="text-accent">integrated</span>
        </h2>
        <p className="apps-reveal mt-4 max-w-xl text-foreground/60 xl:max-w-2xl xl:text-lg">
          Reviews, loyalty, search, payments, shipping, wishlist, forms, AI
          and automation &mdash; wired into the theme and styled to match.
        </p>

        <div
          className="apps-reveal relative mt-36 h-[290px] w-full sm:mt-40 sm:h-[380px] md:mt-40 md:h-[420px] xl:mt-36 xl:h-[480px] 2xl:h-[520px]"
          style={{ perspective: "1600px" }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-[240px] w-[205px] sm:h-[285px] sm:w-[245px] md:h-[315px] md:w-[270px] xl:h-[355px] xl:w-[305px] 2xl:h-[385px] 2xl:w-[330px]">
              {APPS.map((app, i) => {
                const s = forwardOffset(i, active);
                const isActive = s === 0;
                const slot = s <= VISIBLE_STEPS ? slotFor(s) : HIDDEN;
                const isClickable = s <= VISIBLE_STEPS && slot.opacity > 0.05;

                // on exit the active card flips over (a full rotateY turn)
                // while sliding and shrinking along the same curve the
                // trailing cards follow, landing just past the last visible
                // step so it reads as flipping to the back of the queue
                const style =
                  isActive && popping
                    ? {
                        x: FLIP_TARGET.x,
                        y: FLIP_TARGET.y,
                        scale: FLIP_TARGET.scale,
                        rotate: FLIP_TARGET.rotate,
                        rotateY: 180,
                        opacity: 0,
                        blur: FLIP_TARGET.blur,
                        z: 5,
                        duration: POP_MS,
                      }
                    : { ...slot, duration: 700 };

                return (
                  <button
                    key={app.id}
                    type="button"
                    aria-label={
                      isActive ? app.name : `Bring ${app.name} to front`
                    }
                    onClick={() => {
                      if (!isActive) bringToFront(i);
                    }}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse" && isClickable) {
                        setMouseHovered(true);
                      }
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === "mouse") {
                        setMouseHovered(false);
                      }
                    }}
                    onPointerDown={(e) => {
                      if (e.pointerType !== "mouse" && isClickable) {
                        setTouchHeld(true);
                      }
                    }}
                    onPointerUp={(e) => {
                      if (e.pointerType !== "mouse") {
                        setTouchHeld(false);
                      }
                    }}
                    onPointerCancel={() => setTouchHeld(false)}
                    className="absolute inset-0 rounded-[1.5rem] ease-out focus:outline-none"
                    style={{
                      transitionProperty: "transform, filter, opacity",
                      transitionDuration: `${style.duration}ms`,
                      transform: `translate(${style.x}px, ${style.y}px) rotate(${style.rotate}deg) rotateY(${style.rotateY}deg) scale(${style.scale})`,
                      filter: `blur(${style.blur}px)`,
                      opacity: style.opacity,
                      zIndex: style.z,
                      pointerEvents: isClickable ? "auto" : "none",
                      cursor: isActive ? "default" : "pointer",
                    }}
                  >
                    <AppCard app={app} active={isActive} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
