"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type Hero3DPortraitProps = {
  src: string;
  alt: string;
  className?: string;
};

/**
 * A background-removed cutout portrait that reveals by rising out of
 * darkness: it starts fully black and invisible, then brightens and fades
 * in in place (no spin/flip), and the clip's own looping animation (the
 * gold ring) starts playing right as the reveal lands. Replays every time
 * the hero section is scrolled back into view, mirroring
 * ScrollActivatedVideo's re-trigger behavior.
 */
export default function Hero3DPortrait({
  src,
  alt,
  className,
}: Hero3DPortraitProps) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    const playReveal = () => {
      // restart the clip's own animation from frame one right as it
      // becomes visible, so it reads as "starting" rather than having
      // been silently looping behind the dark-to-light fade
      img.src = "";
      requestAnimationFrame(() => {
        img.src = src;
      });

      gsap.fromTo(
        img,
        {
          opacity: 0,
          filter: "brightness(0) saturate(0.4)",
        },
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
        if (entry.isIntersecting) playReveal();
      },
      { threshold: 0.4 }
    );
    observer.observe(img);
    return () => observer.disconnect();
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      className={className}
      style={{ willChange: "opacity, filter" }}
    />
  );
}
