"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  SiShopify,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiMongodb,
} from "react-icons/si";
import { triggerMediaReplay } from "@/components/media/ReplayableMedia";
import ClipCycler, { type Clip } from "@/components/media/ClipCycler";
import RotatingWord from "@/components/media/RotatingWord";
import StatsRow from "@/components/sections/StatsRow";

const ROTATING_BUILDS = [
  "experiences",
  "storefronts",
  "custom apps",
  "custom extensions",
  "checkout flows",
];

const TECH_ICONS = [
  { Icon: SiShopify, label: "Shopify", color: "#95BF47" },
  { Icon: SiReact, label: "React", color: "#61DAFB" },
  { Icon: SiNextdotjs, label: "Next.js", color: "#E5E7EB" },
  { Icon: SiNodedotjs, label: "Node.js", color: "#5FA04E" },
  { Icon: SiJavascript, label: "JavaScript", color: "#F7DF1E" },
  { Icon: SiHtml5, label: "HTML5", color: "#E34F26" },
  { Icon: SiCss, label: "CSS3", color: "#2F9FD1" },
  { Icon: SiMongodb, label: "MongoDB", color: "#47A248" },
];

// the two hero clips play one after another: the front-facing portrait,
// then the profile that dissolves into a vortex. durationMs is one full
// play-through of each gif (frames x per-frame delay).
const HERO_CLIPS: Clip[] = [
  { src: "/media/contact-turn.gif", durationMs: 1620 },
  { src: "/media/hero-vortex.gif", durationMs: 1980 },
];

export default function HeroSection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const [matchedHeight, setMatchedHeight] = useState<number | null>(null);

  // The visual's height used to be a handful of guessed min-h-[*] values
  // per breakpoint, which drifted taller than the actual text column and
  // let the portrait spill past the stats row below it. Measuring the
  // left column directly and applying that as the visual's height keeps
  // the two columns genuinely equal, at every width and however long the
  // copy gets. Only applied side-by-side (md+) - stacked on mobile, the
  // "same height as the text" comparison doesn't apply.
  useEffect(() => {
    const leftCol = leftColRef.current;
    if (!leftCol) return;

    const mq = window.matchMedia("(min-width: 1024px)");

    const measure = () => {
      if (mq.matches) {
        setMatchedHeight(leftCol.getBoundingClientRect().height);
      } else {
        setMatchedHeight(null);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(leftCol);
    mq.addEventListener("change", measure);

    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-badge", { y: 16, opacity: 0, duration: 0.5 })
        .from(
          ".hero-heading-line",
          { y: 28, opacity: 0, duration: 0.6, stagger: 0.1 },
          "-=0.25"
        )
        .from(".hero-copy", { y: 16, opacity: 0, duration: 0.5 }, "-=0.3")
        .from(
          ".hero-cta",
          { y: 16, opacity: 0, duration: 0.5, stagger: 0.1 },
          "-=0.3"
        )
        .from(
          ".hero-tech-icon",
          { y: 10, opacity: 0, duration: 0.35, stagger: 0.05 },
          "-=0.25"
        )
        .from(
          ".hero-visual",
          { scale: 0.92, opacity: 0, duration: 0.7 },
          "-=0.6"
        )
        .from(".hero-stat", { y: 14, opacity: 0, duration: 0.4, stagger: 0.08 }, "-=0.2");

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.to(".hero-tech-wave", {
          y: -5,
          duration: 1.2,
          ease: "sine.inOut",
          stagger: {
            each: 0.15,
            repeat: -1,
            yoyo: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Every clip on the page gets its two free loops on first load. The only
  // other time they're allowed to replay is when the visitor scrolls away
  // from the landing section and then back into it - this is the single
  // place that decides that moment and tells every clip to restart.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    let hasEntered = false;
    let hasLeftSinceEntering = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (hasEntered && hasLeftSinceEntering) {
            triggerMediaReplay();
          }
          hasEntered = true;
          hasLeftSinceEntering = false;
        } else if (hasEntered) {
          hasLeftSinceEntering = true;
        }
      },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      ref={rootRef}
      className="portfolio-section pt-20 pb-3 md:pt-28 md:pb-6"
    >
      {/* local neon ambient glow, same treatment as every other section
          (matching Contact's), on top of the shared fixed AmbientBackground */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 right-[-10%] h-[26rem] w-[26rem] rounded-full bg-accent/25 blur-[120px]" />
        <div className="absolute bottom-[-14rem] left-[-8%] h-[24rem] w-[24rem] rounded-full bg-accent-dim/40 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-6 lg:px-12">
      <div className="grid grid-cols-1 items-stretch gap-[1.152rem] lg:grid-cols-2 lg:gap-[1.44rem]">
        {/* left column: copy */}
        <div ref={leftColRef}>
          <span className="hero-badge inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-accent-soft uppercase">
            I&apos;m a Shopify Developer
          </span>

          <h1 className="hero-heading-line mt-4 text-4xl font-bold leading-[1.1] tracking-tight md:mt-6 md:text-6xl xl:text-7xl 2xl:text-8xl">
            Hi, I&apos;m <span className="text-accent">Noufal</span>
          </h1>
          <h3 className="hero-heading-line mt-2 text-lg font-semibold text-foreground/70 md:mt-3 md:text-2xl xl:text-3xl">
            I build Shopify{" "}
            <RotatingWord words={ROTATING_BUILDS} className="text-white" />.
          </h3>

          <p className="hero-copy mt-4 max-w-lg text-sm leading-relaxed text-foreground/70 md:mt-6 md:text-base xl:max-w-xl xl:text-lg">
            Shopify developer building storefronts, apps, and checkout
            extensions for ecommerce brands across the US, UAE, Saudi
            Arabia, India, and South Africa.
          </p>

          <div className="mt-5 flex flex-wrap gap-3 md:mt-8 md:gap-4">
            <span className="btn-bob inline-block">
              <a
                href="#projects"
                className="hero-cta inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105 md:px-6 md:py-3 xl:px-8 xl:py-4 xl:text-base"
              >
                View My Work
                <span aria-hidden>↗</span>
              </a>
            </span>
            <span className="btn-bob inline-block" style={{ animationDelay: "250ms" }}>
              <a
                href="/noufal-najeem-resume.pdf"
                download
                className="hero-cta inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-white/5 md:px-6 md:py-3 xl:px-8 xl:py-4 xl:text-base"
              >
                Download CV
                <span aria-hidden>↓</span>
              </a>
            </span>
          </div>

          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-foreground/40 md:mt-10 xl:text-sm">
            Technologies I work with
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xl md:mt-4 md:gap-5 md:text-2xl xl:gap-6 xl:text-3xl">
            {TECH_ICONS.map(({ Icon, label, color }) => (
              <span
                key={label}
                tabIndex={0}
                aria-label={label}
                className="hero-tech-icon group relative inline-flex cursor-pointer items-center justify-center rounded-md p-0.5 focus:outline-none"
              >
                <span className="hero-tech-wave inline-flex">
                  <Icon
                    aria-hidden
                    style={{ color }}
                    className="block h-[1em] w-[1em] opacity-90 transition-[opacity,transform] duration-200 group-hover:-translate-y-1 group-hover:scale-110 group-hover:opacity-100 group-focus-visible:-translate-y-1 group-focus-visible:scale-110"
                  />
                </span>
                <span
                  role="tooltip"
                  className="pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#140d12]/95 px-2.5 py-0.5 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:-top-9 group-hover:opacity-100 group-focus-visible:-top-9 group-focus-visible:opacity-100"
                >
                  {label}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* right column: portrait, stretched to match the left column's
            height (badge through tech icons) via grid stretch, and sized
            up at larger breakpoints so it stays big and noticeable rather
            than sitting fixed-size in an increasingly wide section */}
        <div className="hero-visual relative mx-auto mt-[10px] w-full max-w-[26.4rem] md:max-w-[30.8rem] lg:mx-0 lg:mt-0 xl:max-w-[35.2rem] 2xl:max-w-[39.6rem]">
          {/* dotted grid accent, echoing the reference layout */}
          <svg
            aria-hidden
            className="absolute -top-6 -right-2 hidden h-28 w-28 text-foreground/15 md:-top-10 md:-right-8 md:block xl:h-36 xl:w-36"
          >
            <pattern
              id="hero-dots"
              x="0"
              y="0"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#hero-dots)" />
          </svg>

          {/* looping turn clip, masked the same way as About/Contact so its
              flat studio backdrop fades into the shared ambient background
              instead of sitting in a hard box */}
          <div
            className="relative aspect-[439/390] w-full lg:aspect-auto lg:min-h-[24.2rem]"
            style={matchedHeight ? { height: matchedHeight } : undefined}
          >
            <ClipCycler
              clips={HERO_CLIPS}
              alt="Noufal Najeem N"
              className="h-full w-full object-cover [mask-image:radial-gradient(ellipse_72%_78%_at_center,black_58%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_72%_78%_at_center,black_58%,transparent_100%)] drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 md:mt-16">
        <StatsRow />
      </div>
      </div>
    </section>
  );
}
