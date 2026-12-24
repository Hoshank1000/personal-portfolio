"use client";

import { Suspense, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { AbstractObject } from "./AbstractObject";

type HeroSceneProps = {
  reducedMotion: boolean;
  compact: boolean;
  /** False when the hero has scrolled away — pauses the render loop. */
  active: boolean;
  onReady: () => void;
  onContextLost: () => void;
};

const DPR_DESKTOP: [number, number] = [1, 1.75];
const DPR_COMPACT: [number, number] = [1, 1.25];

/**
 * Keeps the sculpture framed at every canvas aspect ratio.
 * The camera moves back just enough to fit the object, instead of scaling the
 * object (which would make the reflections look softer on small screens).
 */
function CameraRig() {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const perspective = camera as THREE.PerspectiveCamera;
    const aspect = Math.max(size.width / Math.max(size.height, 1), 0.45);
    const halfFov = THREE.MathUtils.degToRad(perspective.fov) / 2;
    // World-space bounds include a little air around the sculpture and its
    // widest pose (the orbit ring), so it never touches the canvas edges.
    const fitHeightDistance = 4.75 / (2 * Math.tan(halfFov));
    const fitWidthDistance = 5.2 / (2 * Math.tan(halfFov) * aspect);

    perspective.position.set(0, 0, Math.max(fitHeightDistance, fitWidthDistance));
    perspective.lookAt(0, 0, 0);
    perspective.updateProjectionMatrix();

    // Important for reduced-motion visitors: the canvas renders on demand
    // (frameloop="demand"), so changing the camera must request a new frame.
    invalidate();
  }, [camera, invalidate, size.width, size.height]);

  return null;
}

/**
 * HeroScene
 * ---------
 * The WebGL layer. It renders:
 * - a transparent canvas (the CSS background shows through),
 * - procedural cinematic lighting from Lightformer panels (no HDR downloads),
 * - the abstract object.
 *
 * Performance notes:
 * - The scene loads only in the browser, lazily, via HeroVisual.tsx.
 * - `frames={1}` bakes the studio environment once instead of every frame.
 * - On mobile, `compact` lowers DPR, disables MSAA and reduces geometry detail.
 * - `frameloop` pauses when the hero is off-screen and on reduced-motion.
 */
export default function HeroScene({
  reducedMotion,
  compact,
  active,
  onReady,
  onContextLost,
}: HeroSceneProps) {
  return (
    <Canvas
      dpr={compact ? DPR_COMPACT : DPR_DESKTOP}
      camera={{ position: [0, 0, 9], fov: 30, near: 0.1, far: 60 }}
      gl={{
        alpha: true,
        antialias: !compact,
        powerPreference: "high-performance",
      }}
      frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;

        gl.domElement.addEventListener(
          "webglcontextlost",
          (event) => {
            event.preventDefault();
            onContextLost();
          },
          { once: true },
        );

        onReady();
      }}
    >
      <CameraRig />

      {/* Direct lights add crisp highlights on top of the baked environment. */}
      <ambientLight intensity={0.35} color="#d8c9c4" />
      <directionalLight position={[4, 6, 4]} intensity={2.2} color="#fff3e8" />
      <pointLight
        position={[0.1, 0.1, 1.5]}
        intensity={5}
        distance={4.2}
        decay={2}
        color="#ff2643"
      />

      <Suspense fallback={null}>
        <AbstractObject reducedMotion={reducedMotion} lowQuality={compact} />

        {/*
          A tiny procedural "studio" rendered once into an environment map.
          Metal needs something to reflect: warm key light above, cool fill on
          the left, crimson strip on the right and a deep wine bounce below.
        */}
        <Environment resolution={compact ? 128 : 256} frames={1}>
          <color attach="background" args={["#050505"]} />
          <Lightformer
            form="rect"
            intensity={6.5}
            color="#fff3e6"
            position={[0, 5.5, 1.5]}
            scale={[6.5, 2.8, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={3.2}
            color="#d9d4ce"
            position={[-5.5, 1.0, 1.5]}
            scale={[1.4, 6.5, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={6.5}
            color="#ff1e3c"
            position={[5.2, 0.2, 0.8]}
            scale={[1.3, 6.4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="circle"
            intensity={3.4}
            color="#f8f0e8"
            position={[-1.6, 1.2, 6]}
            scale={2.2}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#7d1424"
            position={[0, -5.2, 0]}
            scale={[6.5, 3.5, 1]}
            target={[0, 0, 0]}
          />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
