"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { LAHORE_CENTER, smoothstep } from "./geography";

function random(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

export function LahoreEnvironment({ progressRef }: { progressRef: RefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const buildings = useMemo(() => {
    const items = [];
    for (let i = 0; i < 180; i += 1) {
      const block = i % 18;
      const row = Math.floor(i / 18);
      const x = -7.6 + block * 0.86 + (random(i + 2) - 0.5) * 0.28;
      const y = -3.8 + row * 1.52 + (random(i + 9) - 0.5) * 0.34;
      const onRoad =
        (Math.abs(x) < 0.28 && row % 2 === 0) ||
        (Math.abs(y) < 0.24 && block % 5 === 0);
      if (!onRoad) {
        items.push({
          position: [x, y, 0.18 + random(i + 4) * 0.18] as [number, number, number],
          size: [0.48 + random(i + 5) * 0.28, 0.42 + random(i + 6) * 0.34, 0.34 + random(i + 7) * 0.62] as [number, number, number],
          color: random(i + 8) > 0.7 ? "#82766a" : "#aaa08f",
        });
      }
    }
    return items;
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;
    const progress = progressRef.current;
    const appear = smoothstep((progress - 0.58) / 0.18);
    const fade = 1 - smoothstep((progress - 0.72) / 0.16);
    groupRef.current.visible = progress >= 0.58 && progress < 0.9;
    groupRef.current.position.z = THREE.MathUtils.lerp(0.25, 0.05, smoothstep((progress - 0.58) / 0.24));
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.82, 1.12, smoothstep((progress - 0.58) / 0.18)));
    groupRef.current.traverse((object) => {
      if (object instanceof THREE.Mesh && object.material instanceof THREE.MeshStandardMaterial) {
        object.material.transparent = true;
        object.material.opacity = Math.min(appear, fade);
      }
      if (object instanceof THREE.Mesh && object.material instanceof THREE.MeshBasicMaterial) {
        object.material.transparent = true;
        object.material.opacity = Math.min(appear, fade);
      }
    });
  });

  return (
    <group ref={groupRef} visible={false}>
      <mesh position={[0, 0, -0.08]}>
        <planeGeometry args={[16, 10]} />
        <meshStandardMaterial color="#746f62" roughness={0.96} transparent />
      </mesh>
      {[-5.6, -2.8, 0, 2.8, 5.6].map((x) => (
        <mesh key={`v-${x}`} position={[x, 0, 0.02]}>
          <planeGeometry args={[0.16, 10]} />
          <meshBasicMaterial color="#b9b1a1" transparent />
        </mesh>
      ))}
      {[-3.8, -1.9, 0, 1.9, 3.8].map((y) => (
        <mesh key={`h-${y}`} position={[0, y, 0.021]}>
          <planeGeometry args={[16, 0.16]} />
          <meshBasicMaterial color="#b9b1a1" transparent />
        </mesh>
      ))}
      {buildings.map((building, index) => (
        <mesh
          key={`building-${index}`}
          position={[building.position[0], building.position[1], building.position[2] + building.size[2] / 2]}
        >
          <boxGeometry args={building.size} />
          <meshStandardMaterial
            color={building.color}
            roughness={0.82}
            transparent
          />
        </mesh>
      ))}
      <mesh position={[LAHORE_CENTER.lon - LAHORE_CENTER.lon, 3.8, 0.11]}>
        <circleGeometry args={[0.18, 20]} />
        <meshBasicMaterial color="#d9b66f" transparent />
      </mesh>
    </group>
  );
}
