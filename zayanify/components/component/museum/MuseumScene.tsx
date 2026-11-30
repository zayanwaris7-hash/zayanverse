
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


function HaloRing() {
  const haloRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!haloRef.current) return;

    // Smooth continuous rotation
    haloRef.current.rotation.y += delta * 0.65;

    // Gentle floating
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

      {/* Soft outer white glow */}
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

      {/* Inner pure white highlight */}
      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[0.85, 0.009, 16, 128]} />
        <meshBasicMaterial
          color="#ffffff"
          toneMapped={false}
        />
      </mesh>

      {/* White illumination */}
      <pointLight
        color="#ffffff"
        intensity={15}
        distance={5}
        decay={2}
      />

    </group>
  );
}


function StatueController() {
  const group = useRef<THREE.Group>(null);
  const { size } = useThree();

  useFrame((state, delta) => {
    if (!group.current) return;

    // Read the exact X position animated by GSAP.
    const targetX = getMuseumStatueX();

    // Responsive horizontal positioning.
    const mobile = size.width < 768;
    const mobileFactor = mobile ? 0.42 : 1;

    // Direct synchronization with the GSAP timeline.
    group.current.position.x = targetX * mobileFactor;

    // Subtle cinematic floating.
    const floatingY =
      Math.sin(state.clock.elapsedTime * 0.8) * 0.045;

    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      floatingY,
      3,
      delta
    );

    // Slight rotation based on statue position.
    const targetRotation = targetX > 0 ? 0.12 : -0.12;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetRotation,
      3,
      delta
    );

    // Responsive scaling.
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


      {/* Floating Glowing Halo */}
      <HaloRing />



      {/* 3D Statue */}
      <Float
        speed={1}
        rotationIntensity={0.08}
        floatIntensity={0.12}
      >
        <Suspense fallback={<LoadingScreen />}>
          <Statue />
        </Suspense>
      </Float>

      {/* Luxury Metallic Pedestal */}
      <group position={[0, -1.65, 0]}>
        {/* Main pedestal */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.62, 3.5]} />
          <meshStandardMaterial
            color="#111827"
            metalness={0.85}
            roughness={0.24}
          />
        </mesh>

        {/* Gold top trim */}
        <mesh position={[0, 0.32, 0]}>
          <boxGeometry args={[3.56, 0.035, 3.56]} />
          <meshStandardMaterial
            color="#b69a72"
            emissive="#80613b"
            emissiveIntensity={0.8}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Blue bottom light */}
        <mesh position={[0, -0.31, 0]}>
          <boxGeometry args={[3.56, 0.035, 3.56]} />
          <meshStandardMaterial
            color="#426eff"
            emissive="#244cff"
            emissiveIntensity={1.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Top platform */}
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[3.7, 0.06, 3.7]} />
          <meshStandardMaterial
            color="#252b3a"
            metalness={0.95}
            roughness={0.18}
          />
        </mesh>
      </group>
    </group>
  );
}

/* =========================================
   CAMERA CONTROLLER
========================================= */

function CameraController() {
  const target = useRef(new THREE.Vector3(0, 0.2, 0));

  useFrame(({ camera }, delta) => {
    // Keep camera stable so statue movement is visible.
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
