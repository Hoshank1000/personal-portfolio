"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { HeroFallback } from "./HeroFallback";

// The Three.js scene is split into its own bundle and only loads in the browser.
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

/** Keeps the fallback artwork visible if the 3D scene throws at runtime. */
class SceneErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") || canvas.getContext("webgl");

    if (!context) return false;

    // Release the temporary test context straight away.
    const loseContext = (context as WebGLRenderingContext).getExtension(
      "WEBGL_lose_context",
    );
    loseContext?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * HeroVisual
 * ----------
 * Decides whether the real-time sculpture can run and keeps the experience
 * graceful when it cannot:
 *
 * 1. A crisp SVG fallback renders immediately.
 * 2. WebGL support is checked after mount (safe for server rendering).
 * 3. The R3F Canvas loads lazily, fades in when ready, pauses off-screen and
 *    drops to lighter DPR/settings on small screens.
 * 4. Errors and lost WebGL contexts fall back to the illustration.
 */
export function HeroVisual() {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const [webglAvailable, setWebglAvailable] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);
  const [compact, setCompact] = useState(false);
  const [inView, setInView] = useState(true);

  // Check WebGL + track the mobile breakpoint.
  useEffect(() => {
    setWebglAvailable(detectWebGL());

    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateCompact = () => setCompact(mediaQuery.matches);

    updateCompact();
    mediaQuery.addEventListener("change", updateCompact);
    return () => mediaQuery.removeEventListener("change", updateCompact);
  }, []);

  // Pause the render loop when the hero has been scrolled out of view.
  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const sceneVisible = webglAvailable && !sceneFailed;

  return (
    <div ref={wrapperRef} className="relative h-full w-full" aria-hidden="true">
      <HeroFallback hidden={sceneVisible && sceneReady} />

      {sceneVisible ? (
        <div className="hero-canvas-layer" data-ready={sceneReady ? "true" : "false"}>
          <SceneErrorBoundary onError={() => setSceneFailed(true)}>
            <HeroScene
              reducedMotion={prefersReducedMotion}
              compact={compact}
              active={inView}
              onReady={() => setSceneReady(true)}
              onContextLost={() => {
                setSceneReady(false);
                setSceneFailed(true);
              }}
            />
          </SceneErrorBoundary>
        </div>
      ) : null}
    </div>
  );
}
