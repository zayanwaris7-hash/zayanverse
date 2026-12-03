
"use client";

import { useMemo } from "react";
import * as THREE from "three";

export default function StatueBase() {
  const geometry = useMemo(() => {
    const points = [
      new THREE.Vector2(0.0, -1.96),
      new THREE.Vector2(0.75, -1.96),
      new THREE.Vector2(1.25, -1.93),
      new THREE.Vector2(1.48, -1.87),
      new THREE.Vector2(1.53, -1.80),
      new THREE.Vector2(1.48, -1.73),
      new THREE.Vector2(1.28, -1.68),
      new THREE.Vector2(1.12, -1.60),
      new THREE.Vector2(1.02, -1.48),
      new THREE.Vector2(0.96, -1.34),
      new THREE.Vector2(0.88, -1.24),
      new THREE.Vector2(0.0, -1.24),
    ];

    const curve = new THREE.SplineCurve(points);

    const smoothPoints = curve.getPoints(80);

    return new THREE.LatheGeometry(smoothPoints, 128);
  }, []);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#B08D57",
        metalness: 0.82,
        roughness: 0.19,
        envMapIntensity: 1.5,
      }),
    []
  );

  return (
    <group>
      {/* Organic continuous bronze base */}
      <mesh
        geometry={geometry}
        material={material}
        castShadow
        receiveShadow
      />

      {/* Polished circular bronze accent */}
      <mesh position={[0, -1.82, 0]}>
        <torusGeometry args={[1.35, 0.035, 20, 128]} />
        <meshStandardMaterial
          color="#B08D57"
          metalness={0.95}
          roughness={0.1}
        />
      </mesh>

      {/* Subtle upper transition ring */}
      <mesh position={[0, -1.49, 0]}>
        <torusGeometry args={[0.99, 0.018, 16, 128]} />
        <meshStandardMaterial
          color="#B08D57"
          metalness={0.95}
          roughness={0.12}
        />
      </mesh>
    </group>
  );
}
