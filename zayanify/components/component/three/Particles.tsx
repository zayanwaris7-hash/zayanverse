"use client";

import { useMemo, useRef } from "react";
import { Points } from "three";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticlesProps {
  count?: number;
}

export default function Particles({ count = 900 }: ParticlesProps) {
  const pointsRef = useRef<Points>(null);

  const positions = useMemo(() => {
    const data = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      data[i3] = (Math.random() - 0.5) * 18;
      data[i3 + 1] = (Math.random() - 0.5) * 12;
      data[i3 + 2] = (Math.random() - 0.5) * 12;
    }

    return data;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    pointsRef.current.rotation.y += delta * 0.025;
    pointsRef.current.rotation.x += delta * 0.008;

    pointsRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#5c9eff"
        size={0.025}
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}