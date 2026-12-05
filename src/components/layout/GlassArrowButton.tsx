"use client";

import type { ButtonHTMLAttributes } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

type GlassArrowButtonProps = {
  direction: "prev" | "next";
  size?: "sm" | "md";
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;

/**
 * Fully transparent circular arrow button with only a glassmorphic edge glow
 * on the border (no inner background fill or dark drop-shadow behind the ring).
 */
export default function GlassArrowButton({
  direction,
  size = "md",
  className = "",
  ...rest
}: GlassArrowButtonProps) {
  const Icon = direction === "prev" ? FiChevronLeft : FiChevronRight;
  const dims = size === "sm" ? "h-9 w-9" : "h-10 w-10";
  const iconDims = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <button
      type="button"
      className={`group relative flex items-center justify-center rounded-full bg-transparent text-white transition-transform duration-200 hover:scale-110 active:scale-95 ${dims} ${className}`.trim()}
      style={{
        border: "1.5px solid rgba(255,255,255,0.65)",
        boxShadow:
          "0 0 12px rgba(255,255,255,0.32), inset 0 0 6px rgba(255,255,255,0.32)",
      }}
      {...rest}
    >
      <Icon
        className={`relative ${iconDims}`}
        strokeWidth={2.5}
        style={{
          filter: "drop-shadow(0 0 1px rgba(0,0,0,0.9))",
        }}
        aria-hidden
      />
    </button>
  );
}
