"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Stars, useTexture } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { LahoreEnvironment } from "./lahore-environment";
import { RegionalEnvironment } from "./regional-environment";
import { HouseEnvironment } from "./house-environment";
import type { QualityProfile } from "./quality";

type Location = "earth" | "skills" | "projects" | "career" | "contact";

function Earth() {
  const cloudsRef = useRef<THREE.Mesh>(null);
  const [earthTexture, cloudTexture] = useTexture([
    "/textures/earth_atmos_2048.jpg",
    "/textures/earth_clouds_1024.png",
  ]);

  useFrame((_, delta) => {
    if (cloudsRef.current) cloudsRef.current.rotation.y += delta * 0.062;
  });

  return (
    <group>
      <mesh>
        <sphereGeometry args={[2.15, 64, 64]} />
        <meshStandardMaterial map={earthTexture} roughness={0.72} metalness={0.05} />
      </mesh>
      <mesh ref={cloudsRef} scale={1.012}>
        <sphereGeometry args={[2.15, 64, 64]} />
        <meshStandardMaterial
          map={cloudTexture}
          transparent
          opacity={0.38}
          depthWrite={false}
          roughness={1}
        />
      </mesh>
      <mesh scale={1.09}>
        <sphereGeometry args={[2.15, 64, 64]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          vertexShader={`
            varying vec3 vNormal;
            void main() {
              vNormal = normalize(normalMatrix * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            varying vec3 vNormal;
            void main() {
              float intensity = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
              gl_FragColor = vec4(0.20, 0.55, 1.0, 1.0) * intensity;
            }
          `}
        />
      </mesh>
    </group>
  );
}

function CelestialObjects({ location }: { location: Location }) {
  const objects = [
    { position: [-6.5, 3.2, -5], scale: 0.28, color: "#d7d1bd", label: "skills" },
    { position: [6.2, 2.8, -6], scale: 0.38, color: "#7d91a8", label: "projects" },
    { position: [-7.2, -3.2, -8], scale: 0.22, color: "#a88b67", label: "career" },
    { position: [7.5, -3.5, -7], scale: 0.16, color: "#cfd9df", label: "contact" },
  ];
  return (
    <group>
      {objects.map((object) => (
        <mesh
          key={object.label}
          position={object.position as [number, number, number]}
          scale={object.scale * (location === object.label ? 1.35 : 1)}
        >
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color={location === object.label ? "#f0c987" : object.color}
            roughness={0.78}
            emissive={location === object.label ? "#6b4720" : "#000000"}
            emissiveIntensity={location === object.label ? 0.35 : 0}
          />
        </mesh>
      ))}
    </group>
  );
}

function Workstation({
  progressRef,
  computerMode,
}: {
  progressRef: RefObject<number>;
  computerMode: boolean;
}) {
  const screenRef = useRef<THREE.Mesh>(null);
  const screenInteractiveRef = useRef<HTMLDivElement>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeUnavailable, setIframeUnavailable] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (!iframeLoaded) setIframeUnavailable(true);
    }, 8000);
    return () => window.clearTimeout(timeout);
  }, [iframeLoaded]);

  useFrame((state) => {
    if (screenRef.current) {
      screenRef.current.position.z = 0.072 + Math.sin(state.clock.elapsedTime * 1.2) * 0.001;
    }
    if (screenInteractiveRef.current) {
      screenInteractiveRef.current.style.opacity =
        computerMode && progressRef.current >= 0.97 ? "1" : "0";
      screenInteractiveRef.current.style.pointerEvents =
        computerMode && progressRef.current >= 0.97 ? "auto" : "none";
    }
  });
  return (
    <group>
      <mesh position={[0, -1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 0.18, 2.15]} />
        <meshStandardMaterial color="#17191c" metalness={0.72} roughness={0.28} />
      </mesh>
      <mesh position={[-2.45, -2.05, 0]} castShadow>
        <boxGeometry args={[0.18, 2.05, 0.18]} />
        <meshStandardMaterial color="#24272a" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[2.45, -2.05, 0]} castShadow>
        <boxGeometry args={[0.18, 2.05, 0.18]} />
        <meshStandardMaterial color="#24272a" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.05, -0.05]} castShadow>
        <boxGeometry args={[4.7, 2.9, 0.18]} />
        <meshStandardMaterial color="#202225" metalness={0.82} roughness={0.22} />
      </mesh>
      <mesh ref={screenRef} position={[0, 0.05, 0.07]}>
        <planeGeometry args={[4.38, 2.48]} />
        <meshBasicMaterial color="#164d68" toneMapped={false} />
      </mesh>
      <Html
        transform
        position={[0, 0.05, 0.19]}
        scale={0.01}
        distanceFactor={1}
        occlude={false}
        zIndexRange={[30, 0]}
      >
        <div ref={screenInteractiveRef} className="universe-monitor-screen">
          {!iframeLoaded && (
            <div className="universe-monitor-fallback" aria-live="polite">
              {iframeUnavailable ? (
                <>
                  <span>Desktop unavailable</span>
                  <a href="/desktop" target="_blank" rel="noreferrer">Open desktop</a>
                </>
              ) : (
                <span>Loading desktop...</span>
              )}
            </div>
          )}
          <iframe
            src="/desktop"
            title="ZayanVerse desktop"
            allow="clipboard-write"
            onLoad={() => {
              setIframeLoaded(true);
              setIframeUnavailable(false);
            }}
          />
        </div>
      </Html>
      <mesh position={[0, -0.82, 0]} castShadow>
        <boxGeometry args={[0.28, 0.55, 0.24]} />
        <meshStandardMaterial color="#34373a" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.94, 0.25]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <boxGeometry args={[2.45, 0.72, 0.08]} />
        <meshStandardMaterial color="#2b2d30" metalness={0.55} roughness={0.35} />
      </mesh>
      {[-0.95, -0.48, 0, 0.48, 0.95].map((x) => (
        <mesh key={x} position={[x, -0.93, 0.64]} rotation={[-Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.34, 0.13, 0.025]} />
          <meshStandardMaterial color="#73777a" roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[1.62, -0.93, 0.45]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#34373a" metalness={0.4} roughness={0.4} />
      </mesh>
      <pointLight position={[0, 0.8, 2]} intensity={1.4} distance={7} color="#dbeeff" />
      <pointLight position={[-2.7, 0.2, 1]} intensity={0.55} distance={4} color="#d1ae70" />
    </group>
  );
}

function latLonToVector3(latDegrees: number, lonDegrees: number, radius: number) {
  const lat = THREE.MathUtils.degToRad(latDegrees);
  const lon = THREE.MathUtils.degToRad(lonDegrees);
  return new THREE.Vector3(
    radius * Math.cos(lat) * Math.sin(lon),
    radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.cos(lon),
  );
}

function cameraForProgress(progress: number) {
  if (progress < 0.34) {
    const t = progress / 0.34;
    return {
      position: new THREE.Vector3(0, 0, THREE.MathUtils.lerp(8, 5.2, smoothstep(t))),
      distanceTarget: 0,
    };
  }
  if (progress < 0.58) {
    const t = (progress - 0.34) / 0.24;
    return {
      position: new THREE.Vector3(0, 0, THREE.MathUtils.lerp(5.2, 2.85, smoothstep(t))),
      distanceTarget: 0,
    };
  }
  if (progress < 0.82) {
    const t = (progress - 0.58) / 0.24;
    return {
      position: new THREE.Vector3(0, THREE.MathUtils.lerp(0.18, 1.25, smoothstep(t)), THREE.MathUtils.lerp(7.8, 4.8, smoothstep(t))),
      distanceTarget: 1,
    };
  }
  if (progress < 0.88) {
    const t = (progress - 0.82) / 0.06;
    return {
      position: new THREE.Vector3(0, THREE.MathUtils.lerp(1.25, 1.28, smoothstep(t)), THREE.MathUtils.lerp(4.8, 3.55, smoothstep(t))),
      distanceTarget: 1,
    };
  }
  if (progress < 0.94) {
    const t = (progress - 0.88) / 0.06;
    return {
      position: new THREE.Vector3(0, THREE.MathUtils.lerp(1.28, 1.32, smoothstep(t)), THREE.MathUtils.lerp(3.55, 0.15, smoothstep(t))),
      distanceTarget: 1,
    };
  }
  const t = (progress - 0.94) / 0.06;
  return {
    position: new THREE.Vector3(
      0,
      THREE.MathUtils.lerp(1.32, 1.45, smoothstep(t)),
      THREE.MathUtils.lerp(0.15, -0.8, smoothstep(t)),
    ),
    distanceTarget: 1,
  };
}

function smoothstep(value: number) {
  const t = THREE.MathUtils.clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

function CameraRig({
  progressRef,
  earthGroupRef,
}: {
  progressRef: RefObject<number>;
  earthGroupRef: RefObject<THREE.Group | null>;
}) {
  const { camera } = useThree();
  const debugTimer = useRef(0);
  const pakistan = useMemo(() => latLonToVector3(30.3753, 69.3451, 1).normalize(), []);
  const lahore = useMemo(() => latLonToVector3(31.5204, 74.3587, 1).normalize(), []);
  useFrame((_, delta) => {
    const progress = progressRef.current;
    const rig = cameraForProgress(progress);
    const desiredPosition = rig.position;
    camera.position.lerp(desiredPosition, 1 - Math.exp(-delta * 7));

    const earth = earthGroupRef.current;
    if (earth) {
      if (progress < 0.34) {
        earth.rotateY(delta * 0.045);
      } else {
        const destination = progress >= 0.58 ? lahore : pakistan;
        const destinationTurn = smoothstep((progress - 0.34) / 0.24);
        const desiredQuaternion = new THREE.Quaternion().setFromUnitVectors(destination, new THREE.Vector3(0, 0, 1));
        if (destinationTurn > 0) {
          earth.quaternion.slerp(desiredQuaternion, 1 - Math.exp(-delta * (1.2 + destinationTurn * 4)));
        }
      }
    }
    let lookZ = 0;
    const lookY =
      progress >= 0.94
        ? THREE.MathUtils.lerp(1.35, 1.1, smoothstep((progress - 0.94) / 0.06))
        : THREE.MathUtils.lerp(0, 1.35, progress < 0.82 ? smoothstep((progress - 0.58) / 0.24) : 1);
    if (progress >= 0.82 && progress < 0.88) {
      lookZ = THREE.MathUtils.lerp(0, -0.8, smoothstep((progress - 0.82) / 0.06));
    } else if (progress >= 0.88 && progress < 0.94) {
      lookZ = THREE.MathUtils.lerp(-0.8, -2.8, smoothstep((progress - 0.88) / 0.06));
    } else if (progress >= 0.94) {
      lookZ = THREE.MathUtils.lerp(-2.8, -4.18, smoothstep((progress - 0.94) / 0.06));
    }
    const target = new THREE.Vector3(0, lookY, lookZ);
    camera.lookAt(target);

    debugTimer.current += delta;
    if (debugTimer.current > 0.25) {
      debugTimer.current = 0;
      window.dispatchEvent(
        new CustomEvent("zzayan-camera-debug", {
          detail: {
            camera: `${camera.position.x.toFixed(2)}, ${camera.position.y.toFixed(2)}, ${camera.position.z.toFixed(2)}`,
            target: `${target.x.toFixed(2)}, ${target.y.toFixed(2)}, ${target.z.toFixed(2)}`,
            earth: earth
              ? `${earth.rotation.x.toFixed(2)}, ${earth.rotation.y.toFixed(2)}, ${earth.rotation.z.toFixed(2)}`
              : "unavailable",
            earthScale: earth ? earth.scale.x.toFixed(2) : "1",
          },
        }),
      );
    }
  });
  return null;
}

function UniverseWorld({
  entered,
  location,
  progressRef,
  earthGroupRef,
  quality,
  computerMode,
}: {
  entered: boolean;
  location: Location;
  progressRef: RefObject<number>;
  earthGroupRef: RefObject<THREE.Group | null>;
  quality: QualityProfile;
  computerMode: boolean;
}) {
  const earthGroup = useRef<THREE.Group>(null);
  const workstation = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    earthGroupRef.current = earthGroup.current;
    if (earthGroup.current) {
      const progress = progressRef.current;
      const targetX = entered ? THREE.MathUtils.lerp(0, -0.35, smoothstep(progress / 0.82)) : 0;
      earthGroup.current.position.x = THREE.MathUtils.damp(earthGroup.current.position.x, targetX, 2.2, delta);
      const destinationScale = progress > 0.34 ? THREE.MathUtils.lerp(1, 0.35, smoothstep((progress - 0.34) / 0.28)) : 1;
      earthGroup.current.scale.setScalar(
        THREE.MathUtils.damp(earthGroup.current.scale.x, destinationScale, 2.4, delta),
      );
    }
    if (workstation.current) {
      workstation.current.position.z = -4.25;
    }
  });
  return (
    <>
      <ambientLight intensity={0.22} />
      <directionalLight position={[5, 5, 7]} intensity={2.4} color="#fff4d6" castShadow />
      <pointLight position={[-5, -2, 4]} intensity={0.8} color="#6da4ff" />
      <Stars
        radius={55}
        depth={35}
        count={quality === "high" ? 2600 : quality === "balanced" ? 1400 : 700}
        factor={quality === "low" ? 2 : 3}
        saturation={0.15}
        fade
        speed={0.18}
      />
      <CelestialObjects location={location} />
      <group ref={earthGroup}>
        <Earth />
        <GeographicMarker lat={30.3753} lon={69.3451} label="PAKISTAN" />
        <GeographicMarker lat={31.5204} lon={74.3587} label="LAHORE" />
      </group>
      <RegionalEnvironment progressRef={progressRef} />
      <LahoreEnvironment progressRef={progressRef} />
      <HouseEnvironment progressRef={progressRef} />
      <group ref={workstation} position={[0, 1.05, -4.25]}>
        <Workstation progressRef={progressRef} computerMode={computerMode} />
      </group>
    </>
  );
}

function GeographicMarker({ lat, lon, label }: { lat: number; lon: number; label: string }) {
  const position = latLonToVector3(lat, lon, 2.18);
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[label === "LAHORE" ? 0.035 : 0.025, 12, 12]} />
        <meshBasicMaterial color={label === "LAHORE" ? "#f0c987" : "#ffffff"} />
      </mesh>
    </group>
  );
}

export default function UniverseScene({
  entered,
  location,
  progressRef,
  quality,
  computerMode,
}: {
  entered: boolean;
  location: Location;
  progressRef: RefObject<number>;
  quality: QualityProfile;
  computerMode: boolean;
}) {
  const earthGroupRef = useRef<THREE.Group>(null);
  return (
    <Canvas
      dpr={
        quality === "high"
          ? [1, 1.65]
          : quality === "balanced"
            ? [1, 1.35]
            : [1, 1]
      }
      camera={{ position: [0, 0, 8], fov: 48, near: 0.1, far: 120 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <color attach="background" args={["#02040a"]} />
      <fog attach="fog" args={["#02040a", 18, 75]} />
      <Suspense fallback={null}>
        <UniverseWorld
          entered={entered}
          location={location}
          progressRef={progressRef}
          earthGroupRef={earthGroupRef}
          quality={quality}
          computerMode={computerMode}
        />
      </Suspense>
      <CameraRig progressRef={progressRef} earthGroupRef={earthGroupRef} />
    </Canvas>
  );
}
