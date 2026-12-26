"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Use THREE.Timer instead of the deprecated THREE.Clock.
// We create a module-level timer so that elapsed time tracking is consistent
// across the entire sculpture and matches the original THREE.Clock behaviour.
const clock = new THREE.Timer();

/**
 * AbstractObject — "The Threshold"
 * --------------------------------
 * An original, procedurally generated sculpture: six machined metal frames
 * stacked through depth like a sequence of doorways, a faceted crimson core,
 * and one slender steel orbit. Nothing is loaded from a model file.
 *
 * How the geometry works:
 * 1. Each frame starts as a 2D rounded rectangle with a rounded "hole".
 * 2. THREE.ExtrudeGeometry gives that outline depth, edges and a bevel.
 * 3. Frames are staggered along Z and rotated around Y/Z so the stack twists.
 *
 * How the motion works:
 * - An idle sine wave rotates and floats the whole group very slightly.
 * - Mouse position is stored in a target ref; useFrame eases toward it for
 *   an unhurried, frame-rate-independent parallax.
 * - The core turns slowly. Nothing spins fast or uncontrollable.
 */

type FrameTone = "dark" | "steel";

type FrameSpec = {
  width: number;
  height: number;
  wall: number;
  depth: number;
  z: number;
  y: number;
  rotY: number;
  rotZ: number;
  tone: FrameTone;
};

/**
 * Edit these six entries to change the sculpture's silhouette.
 * width/height = outer size, wall = thickness of the frame, z = depth order,
 * rotY/rotZ = twist in radians, tone = dark gunmetal or lighter pewter.
 */
const FRAME_SPECS: FrameSpec[] = [
  { width: 1.7, height: 2.9, wall: 0.15, depth: 0.2, z: -1.12, y: 0.16, rotY: -0.62, rotZ: 0.14, tone: "dark" },
  { width: 2.26, height: 3.38, wall: 0.19, depth: 0.22, z: -0.74, y: 0.05, rotY: -0.36, rotZ: 0.05, tone: "steel" },
  { width: 2.72, height: 3.62, wall: 0.21, depth: 0.24, z: -0.36, y: -0.06, rotY: -0.12, rotZ: -0.06, tone: "dark" },
  { width: 2.5, height: 3.08, wall: 0.2, depth: 0.22, z: 0.02, y: -0.02, rotY: 0.14, rotZ: 0.08, tone: "steel" },
  { width: 2.02, height: 2.6, wall: 0.19, depth: 0.2, z: 0.4, y: 0.07, rotY: 0.4, rotZ: -0.05, tone: "dark" },
  { width: 1.36, height: 2.08, wall: 0.17, depth: 0.18, z: 0.74, y: 0.16, rotY: 0.66, rotZ: 0.12, tone: "steel" },
];

const TONES: Record<FrameTone, { color: string; roughness: number; envMapIntensity: number }> = {
  dark: { color: "#3b3839", roughness: 0.3, envMapIntensity: 1.25 },
  steel: { color: "#8b8480", roughness: 0.22, envMapIntensity: 1.5 },
};

/** Builds a counter-clockwise rounded rectangle as a THREE.Shape or Path. */
function createRoundedRect(
  width: number,
  height: number,
  radius: number,
): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  return shape;
}

/** Turns one FrameSpec into a beveled, extruded geometry. */
function createFrameGeometry(
  spec: FrameSpec,
  lowQuality: boolean,
): THREE.ExtrudeGeometry {
  const cornerRadius = Math.min(0.32, Math.min(spec.width, spec.height) * 0.16);
  const shape = createRoundedRect(spec.width, spec.height, cornerRadius);

  const innerWidth = spec.width - spec.wall * 2;
  const innerHeight = spec.height - spec.wall * 2;
  const innerRadius = Math.max(0.04, cornerRadius - spec.wall);
  shape.holes.push(createRoundedRect(innerWidth, innerHeight, innerRadius));

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: spec.depth,
    steps: 1,
    curveSegments: lowQuality ? 5 : 10,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: lowQuality ? 1 : 3,
  });

  // ExtrudeGeometry grows along +Z from 0; centring keeps rotations natural.
  geometry.center();
  geometry.computeVertexNormals();

  return geometry;
}

type AbstractObjectProps = {
  /** When true the object holds a composed still pose (no idle motion). */
  reducedMotion: boolean;
  /** Fewer curve/bevel segments for phones and low-power devices. */
  lowQuality: boolean;
};

export function AbstractObject({
  reducedMotion,
  lowQuality,
}: AbstractObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();

  // Pointer target (-1..1 on each axis) and the smoothed value we render with.
  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerSmooth = useRef({ x: 0, y: 0 });

  const geometries = useMemo(
    () => FRAME_SPECS.map((spec) => createFrameGeometry(spec, lowQuality)),
    [lowQuality],
  );

  // Free GPU buffers when the scene unmounts.
  useEffect(() => {
    return () => {
      geometries.forEach((geometry) => geometry.dispose());
    };
  }, [geometries]);

  // Listen to the pointer at window level because the canvas ignores pointer
  // events (pointer-events: none) so text and buttons on top stay clickable.
  useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerTarget.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [reducedMotion]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    // Elapsed time since mount, driven by a THREE.Timer to avoid the
    // deprecated THREE.Clock. The timer is updated each frame so that
    // getElapsed() returns continuously advancing time. All rotation and
    // orbit calculations below remain identical in behaviour to the
    // original clock-based timing.
    clock.update();
    const elapsed = clock.getElapsed();
    const safeDelta = Math.min(delta, 0.05);

    // Ease the pointer value toward its target. Using an exponential decay
    // makes the smoothing feel the same at 60Hz, 120Hz or lower frame rates.
    const ease = 1 - Math.exp(-safeDelta * 2.8);
    pointerSmooth.current.x +=
      (pointerTarget.current.x - pointerSmooth.current.x) * ease;
    pointerSmooth.current.y +=
      (pointerTarget.current.y - pointerSmooth.current.y) * ease;

    const compactView = size.width < 520;
    const baseY = compactView ? -0.24 : -0.4;
    const pointerX = reducedMotion ? 0 : pointerSmooth.current.x;
    const pointerY = reducedMotion ? 0 : pointerSmooth.current.y;

    group.rotation.y =
      baseY + Math.sin(elapsed * 0.22) * 0.1 + pointerX * 0.3;
    group.rotation.x =
      0.08 + Math.sin(elapsed * 0.17) * 0.035 - pointerY * 0.15;
    group.rotation.z = -0.04 + Math.sin(elapsed * 0.13) * 0.02;
    // Nudged left of centre: the tilted orbit reaches further to the right,
    // so this keeps the sculpture's visual mass balanced inside the canvas.
    group.position.x = -0.26;
    group.position.y = 0.02 + Math.sin(elapsed * 0.5) * 0.045;

    if (coreRef.current) {
      coreRef.current.rotation.set(0.2, elapsed * 0.22, 0.12);
    }
  });

  return (
    <group ref={groupRef} rotation={[0.08, -0.4, -0.04]} position={[-0.26, 0.02, 0]}>
      {/* Six stacked, twisting frames */}
      {FRAME_SPECS.map((spec, index) => {
        const tone = TONES[spec.tone];

        return (
          <mesh
            key={index}
            geometry={geometries[index]}
            position={[0, spec.y, spec.z]}
            rotation={[0, spec.rotY, spec.rotZ]}
          >
            <meshPhysicalMaterial
              color={tone.color}
              metalness={1}
              roughness={tone.roughness}
              clearcoat={0.45}
              clearcoatRoughness={0.2}
              envMapIntensity={tone.envMapIntensity}
            />
          </mesh>
        );
      })}

      {/* Faceted crimson core, glimpsed through the openings */}
      <mesh ref={coreRef} position={[0.08, 0.03, 0.2]}>
        <icosahedronGeometry args={[0.5, lowQuality ? 0 : 1]} />
        <meshPhysicalMaterial
          color="#b30f26"
          metalness={0.72}
          roughness={0.17}
          clearcoat={1}
          clearcoatRoughness={0.12}
          emissive="#3a0911"
          emissiveIntensity={0.45}
          envMapIntensity={1.7}
        />
      </mesh>

      {/* One slim polished orbit that breaks the vertical symmetry */}
      <mesh rotation={[1.08, 0.18, 0.48]} position={[0, 0.02, 0]}>
        <torusGeometry args={[2.06, 0.016, lowQuality ? 8 : 14, lowQuality ? 96 : 160]} />
        <meshPhysicalMaterial
          color="#eee7dd"
          metalness={1}
          roughness={0.1}
          envMapIntensity={2.2}
        />
      </mesh>
    </group>
  );
}
