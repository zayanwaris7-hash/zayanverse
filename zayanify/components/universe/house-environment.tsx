"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import * as THREE from "three";
import { smoothstep } from "./geography";

function PivotDoor({
  progressRef,
  position,
  openAt,
}: {
  progressRef: RefObject<number>;
  position: [number, number, number];
  openAt: number;
}) {
  const pivotRef = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!pivotRef.current) return;
    const amount = smoothstep((progressRef.current - openAt) / 0.035);
    pivotRef.current.rotation.y = THREE.MathUtils.lerp(0, -Math.PI * 0.72, amount);
  });
  return (
    <group ref={pivotRef} position={position}>
      <mesh position={[0.52, 1.12, 0]}>
        <boxGeometry args={[1.04, 2.24, 0.08]} />
        <meshStandardMaterial color="#6e5542" roughness={0.72} />
      </mesh>
      <mesh position={[0.52, 1.12, 0.045]}>
        <boxGeometry args={[0.12, 2.1, 0.035]} />
        <meshStandardMaterial color="#b49a70" metalness={0.18} roughness={0.48} />
      </mesh>
    </group>
  );
}

export function HouseEnvironment({ progressRef }: { progressRef: RefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    const progress = progressRef.current;
    const appear = smoothstep((progress - 0.70) / 0.12);
    groupRef.current.visible = progress >= 0.70;
    groupRef.current.scale.setScalar(0.96 + appear * 0.04);
    groupRef.current.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        const material = object.material;
        if (Array.isArray(material)) {
          material.forEach((item) => {
            item.transparent = true;
            item.opacity = appear;
          });
        } else if (material instanceof THREE.MeshStandardMaterial || material instanceof THREE.MeshBasicMaterial) {
          material.transparent = true;
          material.opacity = appear;
        }
      }
    });
  });

  return (
    <group ref={groupRef} visible={false}>
      <group position={[0, 0, 0]}>
        <mesh position={[0, -0.09, 0]} receiveShadow>
          <boxGeometry args={[8.8, 0.18, 11]} />
          <meshStandardMaterial color="#aaa49a" roughness={0.9} />
        </mesh>
        <mesh position={[-4.15, 1.8, -1]} castShadow receiveShadow>
          <boxGeometry args={[0.22, 3.6, 8]} />
          <meshStandardMaterial color="#d7d1c7" roughness={0.78} />
        </mesh>
        <mesh position={[4.15, 1.8, -1]} castShadow receiveShadow>
          <boxGeometry args={[0.22, 3.6, 8]} />
          <meshStandardMaterial color="#d7d1c7" roughness={0.78} />
        </mesh>
        <mesh position={[0, 3.62, -1]} castShadow receiveShadow>
          <boxGeometry args={[8.5, 0.22, 8]} />
          <meshStandardMaterial color="#c9c3b8" roughness={0.82} />
        </mesh>

        <mesh position={[0, 2.72, 3.88]} castShadow>
          <boxGeometry args={[8.5, 1.8, 0.22]} />
          <meshStandardMaterial color="#d5d0c7" roughness={0.78} />
        </mesh>
        <mesh position={[-2.75, 1.12, 3.88]} castShadow>
          <boxGeometry args={[3, 2.24, 0.22]} />
          <meshStandardMaterial color="#d5d0c7" roughness={0.78} />
        </mesh>
        <mesh position={[2.75, 1.12, 3.88]} castShadow>
          <boxGeometry args={[3, 2.24, 0.22]} />
          <meshStandardMaterial color="#d5d0c7" roughness={0.78} />
        </mesh>
        <PivotDoor
          progressRef={progressRef}
          position={[-1.25, 0, 3.72]}
          openAt={0.86}
        />

        <mesh position={[0, 3.95, 3.75]} castShadow>
          <boxGeometry args={[9.2, 0.26, 0.55]} />
          <meshStandardMaterial color="#8a8175" roughness={0.72} />
        </mesh>
      </group>

      <group position={[0, 0, -4.8]}>
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.4, 3, 0.16]} />
          <meshStandardMaterial color="#c8c1b5" roughness={0.82} />
        </mesh>
        <PivotDoor progressRef={progressRef} position={[-0.52, 0, 0.12]} openAt={0.94} />
        <mesh position={[0, 0.03, 0.24]} receiveShadow>
          <boxGeometry args={[5.4, 0.16, 3.8]} />
          <meshStandardMaterial color="#8d8172" roughness={0.9} />
        </mesh>

        <mesh position={[0, 0.58, 1.62]} castShadow>
          <boxGeometry args={[3.3, 1.16, 0.8]} />
          <meshStandardMaterial color="#665e55" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.18, 1.58]} castShadow>
          <boxGeometry args={[3.8, 0.28, 1.15]} />
          <meshStandardMaterial color="#4e5c57" roughness={0.78} />
        </mesh>

        <mesh position={[-2.18, 1.12, 1.25]} castShadow>
          <boxGeometry args={[0.92, 2.24, 0.38]} />
          <meshStandardMaterial color="#9a8c77" roughness={0.84} />
        </mesh>
        <mesh position={[2.18, 1.12, 1.25]} castShadow>
          <boxGeometry args={[0.92, 2.24, 0.38]} />
          <meshStandardMaterial color="#9a8c77" roughness={0.84} />
        </mesh>

        <group position={[1.25, 1.25, 0.3]}>
          <mesh position={[0, -0.92, 0]} castShadow>
            <boxGeometry args={[1.8, 0.16, 0.8]} />
            <meshStandardMaterial color="#24272a" metalness={0.72} roughness={0.26} />
          </mesh>
          <mesh position={[0, 0.25, -0.1]} castShadow>
            <boxGeometry args={[1.76, 1.08, 0.12]} />
            <meshStandardMaterial color="#202225" metalness={0.78} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0.25, -0.025]}>
            <planeGeometry args={[1.62, 0.94]} />
            <meshBasicMaterial color="#15191d" />
          </mesh>
          <pointLight position={[0, 0.2, 1]} intensity={1.15} distance={5} color="#dbeeff" />
        </group>

        <pointLight position={[0, 2.7, 2]} intensity={1.2} distance={8} color="#f1cf92" />
        <pointLight position={[-2.2, 2.2, 1]} intensity={0.42} distance={5} color="#d9efff" />
      </group>

      <mesh position={[0, 0.95, 5.7]} castShadow>
        <boxGeometry args={[10, 1.9, 0.18]} />
        <meshStandardMaterial color="#b8ae9d" roughness={0.8} />
      </mesh>
    </group>
  );
}
