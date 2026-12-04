"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type ReplayableMediaProps = {
  src: string;
  alt: string;
  className?: string;
  /** Hero-style rise-from-darkness fade every time this element scrolls
      into view. The clip's own frame playback is NOT restarted by this -
      see REPLAY_EVENT below for that. */
  revealOnScroll?: boolean;
};

/**
 * Every clip on the site (hero, about, contact) is encoded to loop twice
 * on its own, then settle on its last frame like a still photo - so a
 * fresh page load (or a plain refresh) always gets its two free plays for
 * free, no JS required.
 *
 * The only thing JS needs to do is decide when to let a clip play its two
 * loops again after it has already settled: that is "portfolio:replay-
 * media", fired once whenever the landing/hero section is scrolled away
 * from and then back into view. Every clip on the page listens for it and
 * restarts together.
 */
const REPLAY_EVENT = "portfolio:replay-media";

export function triggerMediaReplay() {
  window.dispatchEvent(new Event(REPLAY_EVENT));
}

export default function ReplayableMedia({
  src,
  alt,
  className,
  revealOnScroll = false,
}: ReplayableMediaProps) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    const restartPlayback = () => {
      // forces the browser to reload the clip from frame one, so it reads
      // as "starting" again rather than sitting frozen on its last frame
      img.src = "";
      requestAnimationFrame(() => {
        img.src = src;
      });
    };

    let disconnectObserver: (() => void) | undefined;

    if (revealOnScroll) {
      const revealFade = () => {
        gsap.fromTo(
          img,
          { opacity: 0, filter: "brightness(0) saturate(0.4)" },
          {
            opacity: 1,
            filter: "brightness(1) saturate(1)",
            duration: 1.3,
            ease: "power2.out",
            overwrite: true,
          }
        );
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) revealFade();
        },
        { threshold: 0.4 }
      );
      observer.observe(img);
      disconnectObserver = () => observer.disconnect();
    }

    window.addEventListener(REPLAY_EVENT, restartPlayback);

    return () => {
      window.removeEventListener(REPLAY_EVENT, restartPlayback);
      disconnectObserver?.();
    };
  }, [src, revealOnScroll]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      className={className}
      style={revealOnScroll ? { willChange: "opacity, filter" } : undefined}
    />
  );
}
