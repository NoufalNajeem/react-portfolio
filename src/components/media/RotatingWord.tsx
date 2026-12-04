"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type RotatingWordProps = {
  words: string[];
  className?: string;
  intervalMs?: number;
};

export default function RotatingWord({
  words,
  className,
  intervalMs = 2200,
}: RotatingWordProps) {
  const [index, setIndex] = useState(0);
  const wordRef = useRef<HTMLSpanElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [words.length, intervalMs]);

  useEffect(() => {
    const el = wordRef.current;
    if (!el) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    gsap.fromTo(
      el,
      { y: 14, opacity: 0, filter: "blur(6px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.5, ease: "power3.out" }
    );
  }, [index]);

  return (
    <span ref={wordRef} className={className}>
      {words[index]}
    </span>
  );
}
