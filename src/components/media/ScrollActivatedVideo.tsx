"use client";

import { useEffect, useRef } from "react";

type ScrollActivatedVideoProps = {
  src: string;
  poster?: string;
  className?: string;
  /** Replay from the start every time it re-enters view. Default true. */
  replayOnReenter?: boolean;
};

/**
 * A video that stays paused on its poster frame until it scrolls into
 * view, then plays. Built for a short clip (a converted GIF) used as a
 * one-shot reveal rather than a background loop.
 */
export default function ScrollActivatedVideo({
  src,
  poster,
  className,
  replayOnReenter = true,
}: ScrollActivatedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (replayOnReenter) {
            video.currentTime = 0;
          }
          void video.play().catch(() => {
            /* autoplay can be blocked before any user interaction; the
               poster frame still shows, so this fails silently */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [replayOnReenter]);

  return (
    <video
      ref={videoRef}
      className={className}
      poster={poster}
      muted
      playsInline
      preload="auto"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
