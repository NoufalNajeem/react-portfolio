"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FiMapPin, FiBriefcase, FiBookOpen, FiArrowUpRight } from "react-icons/fi";
import ReplayableMedia from "@/components/media/ReplayableMedia";

const QUICK_FACTS = [
  {
    icon: FiMapPin,
    label: "Based in",
    value: "Kollam, Kerala, India",
  },
  {
    icon: FiBriefcase,
    label: "Currently",
    value: "Shopify Developer @ Codilar",
  },
  {
    icon: FiBookOpen,
    label: "Education",
    value: "MCA, University of Kerala",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const revealedRef = useRef(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealedRef.current) {
          revealedRef.current = true;
          const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
            tl.from(".about-badge", { y: 16, opacity: 0, duration: 0.5 })
              .from(".about-heading", { y: 28, opacity: 0, duration: 0.6 }, "-=0.25")
              .from(".about-copy", { y: 16, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.3")
              .from(
                ".about-card",
                { y: 20, opacity: 0, duration: 0.5, stagger: 0.12 },
                "-=0.3"
              )
              .from(
                ".about-cta",
                { y: 16, opacity: 0, duration: 0.5, stagger: 0.1 },
                "-=0.3"
              )
              .from(
                ".about-visual",
                { scale: 0.92, opacity: 0, duration: 0.7 },
                "-=0.6"
              );
          }, el);
          return () => ctx.revert();
        }
      },
      // flat low threshold + rootMargin fires reliably regardless of the
      // section's own total height (see other sections)
      { threshold: 0, rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);

    return () => io.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="portfolio-section py-12 md:py-16 xl:py-20">
      {/* local neon ambient glow, same treatment as every other section */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 right-[-8%] h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-12rem] left-[-6rem] h-[26rem] w-[26rem] rounded-full bg-accent-dim/40 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[1500px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          {/* left column: text, capped so it can never run under the clip */}
          <div className="min-w-0 max-w-[40rem] xl:max-w-[44rem]">
            <span className="about-badge inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-accent-soft uppercase">
              Get to know me
            </span>

            <h2 className="about-heading mt-6 text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl xl:text-6xl">
              About <span className="text-accent">Me</span>
            </h2>

            <p className="about-copy mt-6 text-foreground/70 leading-relaxed xl:max-w-xl xl:text-lg">
              I&apos;m a Shopify developer at Codilar, building and
              customizing storefronts, checkout UI extensions, customer
              account extensions, and discount functions for ecommerce
              brands across the US, UAE, Saudi Arabia, India, and South
              Africa. Day to day that&apos;s Liquid theme work, React/Node.js
              apps and extensions, third-party integrations, and
              performance and SEO tuning.
            </p>
            {/* second paragraph stays collapsed until "Read more" is clicked */}
            <div
              id="about-more"
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden" aria-hidden={!expanded}>
                <p className="about-copy mt-4 text-foreground/70 leading-relaxed xl:max-w-xl xl:text-lg">
              I hold a Master&apos;s in Computer Applications from the
              University of Kerala, after a B.Sc. in Computer Science. I
              like owning a project end to end: gathering requirements,
              building the solution, and staying the client&apos;s point of
              contact until it&apos;s live, often leaning on AI-assisted
              workflows to move noticeably faster without cutting corners.
                            </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              aria-controls="about-more"
              className="about-copy mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white transition-opacity hover:opacity-80 xl:text-base"
            >
              Read{" "}
              <span className="text-accent">{expanded ? "less.." : "more.."}</span>
            </button>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {QUICK_FACTS.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="about-card flex min-w-0 flex-col items-start rounded-[1.25rem] border border-border bg-surface/60 px-5 py-6 xl:px-6 xl:py-8"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent-soft xl:h-12 xl:w-12">
                    <Icon className="h-5 w-5 xl:h-6 xl:w-6" />
                  </span>
                  <span className="mt-3 text-xs uppercase tracking-[0.2em] text-foreground/40 xl:text-sm">
                    {label}
                  </span>
                  <span className="mt-1 w-full text-sm font-medium text-foreground/90 break-words xl:text-base">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <span className="btn-bob inline-block">
                <a
                  href="/noufal-najeem-resume.pdf"
                  download
                  className="about-cta inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105 xl:px-8 xl:py-4 xl:text-base"
                >
                  Download CV
                  <span aria-hidden>↓</span>
                </a>
              </span>
              <span className="btn-bob inline-block" style={{ animationDelay: "250ms" }}>
                <a
                  href="#contact"
                  className="about-cta inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-white/5 xl:px-8 xl:py-4 xl:text-base"
                >
                  Let&apos;s talk
                  <FiArrowUpRight aria-hidden />
                </a>
              </span>
            </div>
          </div>

          {/* right column: one clip for every screen size. The box is a fixed
              portrait ratio and the clip is cover-cropped into it, so the
              figure and its ring always sit fully inside the box (nothing is
              sliced off at the edge, so nothing can read as overlapping the
              text column). */}
          <div className="about-visual relative mx-auto aspect-[5/6] w-full max-w-[min(26rem,100%)] md:max-w-[30rem] lg:mx-0 lg:max-w-[min(34rem,100%)] lg:self-center min-[1500px]:max-w-[40rem] min-[1500px]:justify-self-start">
            <ReplayableMedia
              src="/media/hero-turn.webp"
              alt="Noufal Najeem N"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
