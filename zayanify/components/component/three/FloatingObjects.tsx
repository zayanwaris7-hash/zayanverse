"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function FloatingObjects() {
  const sphereRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (sphereRef.current) {
      sphereRef.current.position.y = Math.sin(time * 0.8) * 0.25;
      sphereRef.current.rotation.y += delta * 0.3;
    }

    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.2;
      torusRef.current.rotation.y += delta * 0.35;
    }

    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.4;
      cubeRef.current.rotation.y += delta * 0.3;
      cubeRef.current.position.y = 1.8 + Math.sin(time) * 0.3;
    }

    if (octaRef.current) {
      octaRef.current.rotation.x += delta * 0.3;
      octaRef.current.rotation.z += delta * 0.4;
      octaRef.current.position.y = -1.8 + Math.sin(time * 1.2) * 0.2;
    }
  });

  return (
    <group>
      {/* Central energy sphere */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[1, 64, 64]} />

        <meshStandardMaterial
          color="#071b45"
          metalness={0.8}
          roughness={0.2}
          emissive="#103fbb"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Ring around the sphere */}
      <mesh ref={torusRef} rotation={[1.2, 0.4, 0.3]}>
        <torusGeometry args={[1.5, 0.015, 16, 150]} />

        <meshBasicMaterial
          color="#4e9bff"
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Floating cube */}
      <mesh ref={cubeRef} position={[2.5, 1.8, 0]}>
        <boxGeometry args={[0.35, 0.35, 0.35]} />

        <meshStandardMaterial
          color="#3d7cff"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Floating octahedron */}
      <mesh ref={octaRef} position={[-2.5, -1.8, 0]}>
        <octahedronGeometry args={[0.45]} />

        <meshStandardMaterial
          color="#76b4ff"
          metalness={0.7}
          roughness={0.2}
          emissive="#123d8b"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}