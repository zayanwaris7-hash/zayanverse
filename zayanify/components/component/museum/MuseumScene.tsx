
"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  Float,
} from "@react-three/drei";
import * as THREE from "three";

import Statue from "./Statue";
import LoadingScreen from "./LoadingScreen";
import { getMuseumStatueX } from "./museum-progrss";

/* =========================================
   MATERIAL
========================================= */

const bronzeMaterial = new THREE.MeshStandardMaterial({
  color: "#B08D57",
  metalness: 0.8,
  roughness: 0.24,
  envMapIntensity: 1.5,
});

/* =========================================
   HALO RING
========================================= */

function HaloRing() {
  const haloRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!haloRef.current) return;

    haloRef.current.rotation.y += delta * 0.65;

    haloRef.current.position.y =
      2.4 + Math.sin(state.clock.elapsedTime * 1.5) * 0.035;
  });

  return (
    <group ref={haloRef} position={[0, 2.4, 0]}>

      {/* Main bright white ring */}
      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[0.85, 0.025, 24, 128]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={10}
          toneMapped={false}
          metalness={0.3}
          roughness={0.08}
        />
      </mesh>

      {/* Outer glow */}
      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[0.85, 0.09, 24, 128]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.12}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Middle glow */}
      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[0.85, 0.055, 20, 128]} />
        <meshBasicMaterial
          color="#e8eeff"
          transparent
          opacity={0.2}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner highlight */}
      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[0.85, 0.009, 16, 128]} />
        <meshBasicMaterial
          color="#ffffff"
          toneMapped={false}
        />
      </mesh>

      <pointLight
        color="#ffffff"
        intensity={15}
        distance={5}
        decay={2}
      />
    </group>
  );
}

/* =========================================
   MUSEUM PEDESTAL
========================================= */

function MuseumPedestal() {
  return (
    <group position={[0, -1.65, 0]}>

      {/* 1. Wide bottom foundation */}
      <mesh position={[0, -0.32, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.8, 0.16, 3.8]} />
        <primitive object={bronzeMaterial} attach="material" />
      </mesh>

      {/* 2. Lower decorative tier */}
      <mesh position={[0, -0.19, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.65, 0.12, 3.65]} />
        <meshStandardMaterial
          color="#B08D57"
          metalness={0.85}
          roughness={0.22}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* 3. Main pedestal body */}
      <mesh position={[0, 0.025, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.3, 0.34, 3.3]} />
        <primitive object={bronzeMaterial} attach="material" />
      </mesh>

      {/* 4. Upper decorative collar */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.52, 0.12, 3.52]} />
        <meshStandardMaterial
          color="#B08D57"
          metalness={0.9}
          roughness={0.18}
          envMapIntensity={1.8}
        />
      </mesh>

      {/* 5. Polished gold top border */}
      <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.72, 0.06, 3.72]} />
        <meshStandardMaterial
          color="#B08D57"
          metalness={0.95}
          roughness={0.12}
          envMapIntensity={2}
        />
      </mesh>

      {/* 6. Shiny top surface */}
      <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.62, 0.025, 3.62]} />
        <meshStandardMaterial
          color="#B08D57"
          metalness={0.95}
          roughness={0.1}
          envMapIntensity={2}
        />
      </mesh>

      {/* 7. Fine metallic details */}
      <mesh position={[0, -0.255, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.67, 0.018, 3.67]} />
        <primitive object={bronzeMaterial} attach="material" />
      </mesh>

      <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.36, 0.018, 3.36]} />
        <primitive object={bronzeMaterial} attach="material" />
      </mesh>

    </group>
  );
}

/* =========================================
   STATUE CONTROLLER
========================================= */

function StatueController() {
  const group = useRef<THREE.Group>(null);
  const { size } = useThree();

  useFrame((state, delta) => {
    if (!group.current) return;

    const targetX = getMuseumStatueX();

    const mobile = size.width < 768;
    const mobileFactor = mobile ? 0.42 : 1;

    // GSAP synchronized horizontal movement
    group.current.position.x = targetX * mobileFactor;

    // Subtle cinematic floating
    const floatingY =
      Math.sin(state.clock.elapsedTime * 0.8) * 0.045;

    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      floatingY,
      3,
      delta
    );

    // Slight rotation based on movement
    const targetRotation = targetX > 0 ? 0.12 : -0.12;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetRotation,
      3,
      delta
    );

    // Responsive scaling
    const targetScale = mobile ? 0.72 : 1;

    const scale = THREE.MathUtils.damp(
      group.current.scale.x,
      targetScale,
      3,
      delta
    );

    group.current.scale.setScalar(scale);
  });

  return (
    <group ref={group} position={[3.2, 0, 0]}>

      {/* Floating glowing halo */}
      <HaloRing />

      {/* Statue and pedestal move together */}
      <Float
        speed={1}
        rotationIntensity={0.08}
        floatIntensity={0.12}
      >
        <group>

          {/* 3D Statue */}
          <Suspense fallback={<LoadingScreen />}>
            <Statue />
          </Suspense>

          {/* Existing bronze-gold pedestal */}
          <MuseumPedestal />

        </group>
      </Float>

    </group>
  );
}

/* =========================================
   CAMERA CONTROLLER
========================================= */

function CameraController() {
  const target = useRef(new THREE.Vector3(0, 0.2, 0));

  useFrame(({ camera }, delta) => {
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      0,
      2,
      delta
    );

    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      0.3,
      2,
      delta
    );

    target.current.set(0, 0.2, 0);

    camera.lookAt(target.current);
  });

  return null;
}

/* =========================================
   GALLERY ENVIRONMENT
========================================= */

function Gallery() {
  return (
    <>
      {/* Midnight background */}
      <color attach="background" args={["#080b16"]} />

      <fog attach="fog" args={["#080b16", 10, 28]} />

      {/* Ambient atmosphere */}
      <ambientLight
        intensity={0.65}
        color="#a5b9ff"
      />

      {/* Main cinematic spotlight */}
      <spotLight
        position={[0, 8, 5]}
        angle={0.65}
        penumbra={1}
        intensity={100}
        color="#dce5ff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      {/* Blue side lighting */}
      <pointLight
        position={[-5, 3, -2]}
        intensity={35}
        color="#365bff"
      />

      {/* Warm opposite rim */}
      <pointLight
        position={[5, 4, 1]}
        intensity={28}
        color="#c49b72"
      />

      {/* Front soft light */}
      <pointLight
        position={[0, 2, 7]}
        intensity={12}
        color="#d7e2ff"
      />

      {/* GSAP synchronized statue */}
      <StatueController />

      {/* Gallery floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.99, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color="#090d19"
          metalness={0.55}
          roughness={0.32}
        />
      </mesh>

      {/* Statue shadow */}
      <ContactShadows
        position={[0, -1.97, 0]}
        opacity={0.55}
        scale={9}
        blur={3}
        far={5}
        resolution={512}
        color="#172b69"
      />

      {/* Environment reflections */}
      <Environment
        preset="night"
        environmentIntensity={0.45}
      />
    </>
  );
}

/* =========================================
   MAIN MUSEUM SCENE
========================================= */

export default function MuseumScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: [0, 0.3, 11],
        fov: 38,
        near: 0.1,
        far: 100,
      }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
    >
      <CameraController />
      <Gallery />
    </Canvas>
  );
}
