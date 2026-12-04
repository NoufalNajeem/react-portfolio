"use client";

import { useEffect, useRef, useState } from "react";

export type Clip = {
  src: string;
  /** one full play-through of the clip, in ms (frame count x frame delay) */
  durationMs: number;
};

type ClipCyclerProps = {
  clips: Clip[];
  alt: string;
  className?: string;
};

/**
 * Plays several animated clips one after another: each clip plays through
 * exactly once, then the next one cross-fades in and starts from its first
 * frame, looping around forever.
 *
 * Browsers share one animation timeline per image URL, so simply re-showing
 * the same URL would resume mid-animation. To guarantee a clean restart each
 * clip's bytes are fetched once and every play gets its own object URL.
 * The cycle only runs while the component is on screen (and never when the
 * visitor prefers reduced motion).
 */
export default function ClipCycler({ clips, alt, className }: ClipCyclerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const blobsRef = useRef<(Blob | null)[]>(clips.map(() => null));
  const urlsRef = useRef<string[]>([]);

  const [active, setActive] = useState(0);
  const [srcs, setSrcs] = useState<string[]>(() => clips.map((c) => c.src));
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);

  // fetch every clip once
  useEffect(() => {
    let cancelled = false;
    Promise.all(
      clips.map((c) =>
        fetch(c.src)
          .then((r) => r.blob())
          .catch(() => null)
      )
    ).then((blobs) => {
      if (cancelled) return;
      blobsRef.current = blobs;
      setReady(blobs.every(Boolean));
    });
    return () => {
      cancelled = true;
    };
  }, [clips]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const urls = urlsRef.current;
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, []);

  useEffect(() => {
    if (!ready || !inView || clips.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(async () => {
      const next = (active + 1) % clips.length;
      const blob = blobsRef.current[next];
      if (!blob) return;

      const url = URL.createObjectURL(blob);
      urlsRef.current.push(url);
      try {
        // make sure the first frame is decoded so the fade never shows blank
        const probe = new Image();
        probe.src = url;
        await probe.decode();
      } catch {
        /* decode failures just fall through to a normal load */
      }

      setSrcs((prev) => prev.map((s, i) => (i === next ? url : s)));
      setActive(next);
    }, clips[active].durationMs);

    return () => window.clearTimeout(timer);
  }, [active, ready, inView, clips]);

  return (
    <div ref={rootRef} className="absolute inset-0 h-full w-full">
      {clips.map((clip, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={clip.src}
          src={srcs[i]}
          alt={i === active ? alt : ""}
          aria-hidden={i === active ? undefined : true}
          className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${className ?? ""}`}
          style={{ opacity: i === active ? 1 : 0 }}
          draggable={false}
        />
      ))}
    </div>
  );
}
