"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Particles from "./Particles";
import FloatingObjects from "./FloatingObjects";

export default function Scene() {
  return (
    <div className="scene-canvas">
      <Canvas
        camera={{
          position: [0, 0, 8],
          fov: 45,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
        }}
      >
        <Suspense fallback={null}>
          {/* Ambient lighting */}
          <ambientLight intensity={0.5} />

          {/* Main blue light */}
          <pointLight
            position={[0, 0, 3]}
            color="#3984ff"
            intensity={30}
          />

          {/* Blue side light */}
          <pointLight
            position={[-4, 2, -2]}
            color="#164cff"
            intensity={15}
          />

          {/* White highlight */}
          <pointLight
            position={[4, 3, 2]}
            color="#ffffff"
            intensity={8}
          />

          <Particles count={900} />

          <FloatingObjects />
        </Suspense>
      </Canvas>
    </div>
  );
}