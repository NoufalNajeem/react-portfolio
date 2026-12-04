"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FiMail, FiPhone, FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";

// background-removed laptop clip (transparent animated WebP) so the figure
// sits directly on the page's ambient glow instead of in a flat black box.
const CONTACT_CLIP = "/media/contact-workflow.webp";

// shared by the desktop and mobile copies: keep the whole figure visible
// (object-contain, never cropped at the top) and fade the cut-off feet into
// the page instead of ending on a hard edge.
const CLIP_CLASS =
  "h-full w-full object-cover object-bottom [mask-image:linear-gradient(to_bottom,black_86%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_86%,transparent_100%)] drop-shadow-[0_24px_48px_rgba(0,0,0,0.5)]";

const CONTACT_DETAILS = [
  {
    icon: FiMail,
    label: "Email",
    value: "noufalnajeem44@gmail.com",
    href: "mailto:noufalnajeem44@gmail.com",
  },
  {
    icon: FiPhone,
    label: "Phone",
    value: "+91 75102 52466",
    href: "tel:+917510252466",
  },
  {
    icon: FiMapPin,
    label: "Location",
    value: "Kollam, Kerala, India",
    href: undefined,
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "noufal-najeem-n",
    href: "https://www.linkedin.com/in/noufal-najeem-n-8b4774223",
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const revealedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealedRef.current) {
          revealedRef.current = true;
          const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
            tl.from(".contact-badge", { y: 16, opacity: 0, duration: 0.5 })
              .from(
                ".contact-heading-line",
                { y: 28, opacity: 0, duration: 0.6, stagger: 0.1 },
                "-=0.25"
              )
              .from(".contact-copy", { y: 16, opacity: 0, duration: 0.5 }, "-=0.3")
              .from(
                ".contact-card",
                { y: 20, opacity: 0, duration: 0.5, stagger: 0.12 },
                "-=0.3"
              )
              .from(
                ".contact-cta",
                { y: 16, opacity: 0, duration: 0.5, stagger: 0.1 },
                "-=0.3"
              )
              .from(
                ".contact-visual",
                { scale: 0.92, opacity: 0, duration: 0.7 },
                "-=0.6"
              );
          }, el);
          return () => ctx.revert();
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
      id="contact"
      ref={sectionRef}
      className="portfolio-section py-12 md:py-16 xl:py-20"
    >
      {/* ambient glow, matching the hero's accent treatment */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-[-8%] h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-12rem] right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-accent-dim/40 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* left column: text, shifted toward the left edge of the section */}
          <div className="min-w-0 lg:pr-6">
            <span className="contact-badge inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-accent-soft uppercase">
              Let&apos;s work together
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl xl:text-6xl">
              <span className="contact-heading-line block">
                Got a Shopify store to build
              </span>
              <span className="contact-heading-line block">
                or fix? <span className="text-accent">Let&apos;s talk.</span>
              </span>
            </h2>

            <p className="contact-copy mt-6 max-w-lg text-foreground/70 leading-relaxed xl:max-w-xl xl:text-lg">
              Whether it&apos;s a new storefront, an app integration, or
              getting checkout extensions right, I&apos;m happy to hear about
              it. Reach out directly, or grab my CV for the full picture.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4 xl:grid-cols-4">
              {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent-soft xl:h-12 xl:w-12">
                      <Icon className="h-5 w-5 xl:h-6 xl:w-6" />
                    </span>
                    <span className="mt-3 text-xs uppercase tracking-[0.2em] text-foreground/40 xl:text-sm">
                      {label}
                    </span>
                    <span className="mt-1 w-full text-sm font-medium text-foreground/90 break-words lg:text-[0.8rem] xl:text-base">
                      {value}
                    </span>
                  </>
                );

                const className =
                  "contact-card flex min-w-0 flex-col items-start rounded-[1.25rem] border border-border bg-surface/60 px-5 py-6 transition-colors lg:px-4 xl:px-6 xl:py-8";

                const isExternal = href?.startsWith("http");

                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={`${className} hover:border-accent/40 hover:bg-white/5`}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={label} className={className}>
                    {content}
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <span className="btn-bob inline-block">
                <a
                  href="mailto:noufalnajeem44@gmail.com"
                  className="contact-cta inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105 xl:px-8 xl:py-4 xl:text-base"
                >
                  Say Hello
                  <FiArrowUpRight aria-hidden />
                </a>
              </span>
              <span className="btn-bob inline-block" style={{ animationDelay: "250ms" }}>
                <a
                  href="/noufal-najeem-resume.pdf"
                  download
                  className="contact-cta inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-white/5 xl:px-8 xl:py-4 xl:text-base"
                >
                  Download CV
                  <span aria-hidden>↓</span>
                </a>
              </span>
            </div>

            {/* smaller, contained version for narrow screens, since the
                full-height blended loop below is desktop-only. Same masked-
                edges treatment as the full-size version, so the gif's own
                flat backdrop fades into the page's shared ambient
                background instead of showing as a hard-edged box. */}
            <div className="contact-visual relative mx-auto mt-10 aspect-[780/878] w-full max-w-[min(24rem,100%)] lg:hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CONTACT_CLIP}
                alt="Noufal Najeem N"
                width={878}
                height={780}
                className={CLIP_CLASS}
              />
            </div>

            <p className="contact-cta mt-10 text-xs text-foreground/40 lg:mt-16">
              &copy; 2026 Noufal Najeem N. Built section by section, from
              scratch.
            </p>
          </div>

          {/* right column: a looping turn animation blended into the page,
              matching the text column's height. The clip's own flat
              backdrop is masked to fade at the edges, so it reads as part
              of the scene (sharing the same ambient background as every
              other section) rather than a photo in a box. Desktop/tablet
              only; mobile gets the smaller contained version above
              instead. */}
          <div className="contact-visual relative hidden h-full min-h-[26rem] w-full lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CONTACT_CLIP}
              alt="Noufal Najeem N"
              width={878}
              height={780}
              className={`absolute inset-0 ${CLIP_CLASS}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
