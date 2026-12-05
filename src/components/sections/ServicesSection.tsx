"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { SERVICES } from "@/data/services";
import GlassArrowButton from "@/components/layout/GlassArrowButton";
import ServiceCard from "@/components/sections/ServiceCard";

const TOTAL = SERVICES.length;
const AUTOPLAY_MS = 2128; // pause 10% shorter again (orig 2600 -> 2364 -> 2128)
const LONG_PRESS_MS = 180;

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
  const [inView, setInView] = useState(false);
  const [mouseHovered, setMouseHovered] = useState(false);
  const [touchHeld, setTouchHeld] = useState(false);
  const [longPressIndex, setLongPressIndex] = useState<number | null>(null);

  const sectionRef = useRef<HTMLDivElement>(null);
  const revealedRef = useRef(false);
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const paused = mouseHovered || touchHeld || longPressIndex !== null;

  const next = useCallback(() => setActive((i) => (i + 1) % TOTAL), []);
  const prev = useCallback(() => setActive((i) => (i - 1 + TOTAL) % TOTAL), []);

  const clearLongPress = useCallback(() => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    setTouchHeld(false);
    setLongPressIndex(null);
  }, []);

  const startLongPress = useCallback((idx: number) => {
    if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
    setTouchHeld(true);
    longPressTimerRef.current = setTimeout(() => {
      setActive(idx);
      setLongPressIndex(idx);
    }, LONG_PRESS_MS);
  }, []);

  useEffect(() => {
    if (!touchHeld && longPressIndex === null) return;
    window.addEventListener("pointerup", clearLongPress);
    window.addEventListener("pointercancel", clearLongPress);
    window.addEventListener("touchend", clearLongPress);
    window.addEventListener("touchcancel", clearLongPress);
    return () => {
      window.removeEventListener("pointerup", clearLongPress);
      window.removeEventListener("pointercancel", clearLongPress);
      window.removeEventListener("touchend", clearLongPress);
      window.removeEventListener("touchcancel", clearLongPress);
    };
  }, [clearLongPress, longPressIndex, touchHeld]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);

        if (entry.isIntersecting && !revealedRef.current) {
          revealedRef.current = true;
          gsap.fromTo(
            el.querySelectorAll(".services-reveal"),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out" }
          );
        }
      },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    const timer = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [inView, next, paused]);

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
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setMouseHovered(true);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === "mouse") setMouseHovered(false);
                  }}
                  onPointerDown={(e) => {
                    if (e.pointerType !== "mouse" && visible) {
                      startLongPress(i);
                    }
                  }}
                  onPointerMove={(e) => {
                    if (
                      e.pointerType !== "mouse" &&
                      longPressIndex === null &&
                      longPressTimerRef.current
                    ) {
                      // Allow page scrolling if user is dragging rather than holding still
                      if (Math.abs(e.movementY) > 6 || Math.abs(e.movementX) > 6) {
                        clearLongPress();
                      }
                    }
                  }}
                  onContextMenu={(e) => e.preventDefault()}
                  className="absolute left-1/2 top-1/2 w-64 select-none rounded-[1.5rem] shadow-2xl transition-[transform,filter,opacity] duration-[661ms] ease-in-out [touch-action:manipulation]"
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
                    WebkitTouchCallout: "none",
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
            <GlassArrowButton
              direction="prev"
              aria-label="Previous service"
              onClick={prev}
            />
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
            <GlassArrowButton
              direction="next"
              aria-label="Next service"
              onClick={next}
            />
          </span>
        </div>
      </div>

      {/* Enlarged readable card pop-out while long-pressing on mobile/touch */}
      {longPressIndex !== null &&
        SERVICES[longPressIndex] &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm md:hidden"
          >
            <div className="h-[360px] w-[288px] scale-100 rounded-[1.5rem] shadow-2xl transition-transform duration-150">
              <ServiceCard service={SERVICES[longPressIndex]} active />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
