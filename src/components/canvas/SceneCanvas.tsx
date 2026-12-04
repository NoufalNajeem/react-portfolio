"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Suspense, type ReactNode } from "react";

/**
 * Shared R3F canvas wrapper for a single portfolio section.
 * Each section places its own 3D content inside this as children.
 */
export default function SceneCanvas({
  children,
  ...rest
}: Omit<CanvasProps, "children"> & { children: ReactNode }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      className="!absolute !inset-0"
      {...rest}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}
