"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { SERVICES } from "@/data/services";
import ServiceCard from "@/components/sections/ServiceCard";

const TOTAL = SERVICES.length;
const AUTOPLAY_MS = 2128; // pause 10% shorter again (orig 2600 -> 2364 -> 2128)

// signed cyclic distance from the active card: 0 = hero (center), positive =
// not-yet-shown cards waiting on the right, negative = already-flipped
// cards continuing their curve away on the left. With 9 services this
// splits evenly into -4..4, so every card always sits somewhere on the ring.
function signedOffset(index: number, active: number, total: number) {
  let diff = (index - active) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

type SlotStyle = {
  x: number;
  y: number;
  scale: number;
  rotateY: number;
  blur: number;
  opacity: number;
  z: number;
};

// cards sit on a circular ring around the center card. Each step around the
// ring rotates it a bit further (the flip), bows it up and out along a
// curve, shrinks it, blurs it, and fades it. The result is one sharp hero
// card with a round, curving trail of flipped cards receding both left
// (already shown) and right (coming up), instead of a flat sideways slide.
const RING_ANGLE_STEP = 36; // degrees swept per step around the ring
const RING_RADIUS_X = 420;
const RING_RADIUS_Y = 92;

// rounded to 2 decimals before it ever reaches a style string: a raw
// Math.sin/cos result has 15+ decimal digits, and the browser's CSS
// parser re-serializes that at lower precision once hydration reads it
// back, which React reports as a (harmless but noisy) hydration mismatch.
const r2 = (n: number) => Math.round(n * 100) / 100;

function slotFor(offset: number): SlotStyle {
  if (offset === 0) {
    return { x: 0, y: 0, scale: 1, rotateY: 0, blur: 0, opacity: 1, z: 50 };
  }
  const s = Math.abs(offset);
  const angle = (offset * RING_ANGLE_STEP * Math.PI) / 180;
  return {
    x: r2(RING_RADIUS_X * Math.sin(angle)),
    y: r2(-RING_RADIUS_Y * (1 - Math.cos(angle))),
    scale: r2(Math.max(1 - s * 0.16, 0.4)),
    rotateY: -offset * RING_ANGLE_STEP,
    blur: r2(s * 1.3),
    opacity: r2(Math.max(1 - s * 0.28, 0)),
    z: 50 - s,
  };
}

export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const revealedRef = useRef(false);

  const next = useCallback(() => setActive((i) => (i + 1) % TOTAL), []);
  const prev = useCallback(() => setActive((i) => (i - 1 + TOTAL) % TOTAL), []);

  // autoplay runs continuously the whole time the section is on screen:
  // the interval starts on entering view and is torn down on leaving, so
  // scrolling away and back always resumes cleanly instead of relying on
  // a single interval started once and left running forever.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let intervalId: ReturnType<typeof setInterval> | null = null;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!intervalId) {
            intervalId = setInterval(() => {
              if (!pausedRef.current) next();
            }, AUTOPLAY_MS);
          }
        } else if (intervalId) {
          clearInterval(intervalId);
          intervalId = null;
        }

        if (entry.isIntersecting && !revealedRef.current) {
          revealedRef.current = true;
          gsap.fromTo(
            el.querySelectorAll(".services-reveal"),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out" }
          );
        }
      },
      // threshold 0 + a negative bottom rootMargin fires as soon as the
      // section starts entering view, regardless of how tall its own box
      // is -- a percentage-of-whole-section threshold (the old 0.3) could
      // need a lot of scrolling on a tall section before ever firing
      { threshold: 0, rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (intervalId) clearInterval(intervalId);
    };
  }, [next]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="portfolio-section py-12 md:py-16 xl:py-20"
    >
      {/* local neon ambient glow, same treatment as every other section */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 left-[-8%] h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-12rem] right-[-6%] h-[24rem] w-[24rem] rounded-full bg-accent-dim/40 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-6 lg:px-12">
        <h2 className="services-reveal text-3xl font-bold md:text-5xl xl:text-6xl">
          What I do for <span className="text-accent">Shopify stores</span>
        </h2>
        <p className="services-reveal mt-4 max-w-xl text-foreground/60 xl:max-w-2xl xl:text-lg">
          From a brand-new store to the upkeep of a live one: builds,
          integrations, discounts, upsells, B2B, checkout and speed.
        </p>

        {/* The ring is designed at 460px tall and scaled down on small
            screens. The outer box takes the *scaled* height (design height x
            --s), and the inner stage scales from its top edge, so the cards
            can never spill over the heading and copy above. */}
        <div
          className="services-reveal relative mt-6 h-[calc(460px*var(--s))] w-full [--s:0.6] sm:[--s:0.8] md:mt-10 md:[--s:1] xl:mt-16 xl:[--s:1.1] 2xl:[--s:1.25]"
        >
          <div
            className="absolute left-0 top-0 h-[460px] w-full origin-top"
            style={{ perspective: "1100px", transform: "scale(var(--s))" }}
          >
          {SERVICES.map((service, i) => {
            const offset = signedOffset(i, active, TOTAL);
            const slot = slotFor(offset);
            const visible = slot.opacity > 0;

            return (
              <button
                key={service.id}
                type="button"
                aria-label={`Show ${service.title}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => (pausedRef.current = true)}
                onMouseLeave={() => (pausedRef.current = false)}
                className="absolute left-1/2 top-1/2 w-64 rounded-[1.5rem] shadow-2xl transition-[transform,filter,opacity] duration-[661ms] ease-in-out"
                style={{
                  height: 320,
                  marginLeft: -128,
                  marginTop: -160,
                  transform: `translate(${slot.x}px, ${slot.y}px) rotateY(${slot.rotateY}deg) scale(${slot.scale})`,
                  filter: `blur(${slot.blur}px)`,
                  opacity: slot.opacity,
                  zIndex: slot.z,
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  pointerEvents: visible ? "auto" : "none",
                  cursor: offset === 0 ? "default" : "pointer",
                }}
              >
                <ServiceCard service={service} active={offset === 0} />
              </button>
            );
          })}
          </div>
        </div>

        <div className="services-reveal mt-6 md:mt-8 flex items-center justify-center gap-6">
          <span className="btn-bob inline-block">
            <button
              type="button"
              aria-label="Previous service"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-accent hover:text-accent"
            >
              <FiChevronLeft className="h-5 w-5" />
            </button>
          </span>
          <div className="flex items-center gap-2">
            {SERVICES.map((service, i) => (
              <button
                key={service.id}
                type="button"
                aria-label={`Go to ${service.title}`}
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
              aria-label="Next service"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-accent hover:text-accent"
            >
              <FiChevronRight className="h-5 w-5" />
            </button>
          </span>
        </div>
      </div>
    </section>
  );
}
