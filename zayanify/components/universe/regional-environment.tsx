"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { projectRegional, smoothstep } from "./geography";

type PakistanFeature = {
  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: number[][][] | number[][][][];
  };
};

function seededNoise(x: number, y: number) {
  const value = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

export function RegionalEnvironment({ progressRef }: { progressRef: RefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const [feature, setFeature] = useState<PakistanFeature | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/data/pakistan-110m.geojson")
      .then((response) => {
        if (!response.ok) throw new Error("Pakistan boundary data unavailable");
        return response.json() as Promise<PakistanFeature>;
      })
      .then((data) => {
        if (active) setFeature(data);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const boundaryLines = useMemo(() => {
    if (!feature) return [];
    const polygons =
      feature.geometry.type === "Polygon"
        ? [feature.geometry.coordinates as number[][][]]
        : (feature.geometry.coordinates as number[][][][]);
    return polygons.map((polygon) => polygon[0].map(([lon, lat]) => {
      const [x, y] = projectRegional(lon, lat);
      return new THREE.Vector3(x, y, 0.25);
    }));
  }, [feature]);

  const terrain = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(16, 10, 64, 40);
    const positions = geometry.attributes.position;
    for (let i = 0; i < positions.count; i += 1) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const north = smoothstep((y + 5) / 10);
      const mountainBand = smoothstep((y - 1.2) / 2.1);
      const ridge = Math.sin(x * 0.72) * 0.16 + seededNoise(x * 0.35, y * 0.35) * 0.22;
      const elevation =
        mountainBand * (0.65 + ridge * 1.8) +
        north * seededNoise(x * 0.18, y * 0.18) * 0.12;
      positions.setZ(i, elevation);
    }
    geometry.computeVertexNormals();
    return geometry;
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;
    const progress = progressRef.current;
    const regionalProgress = smoothstep((progress - 0.34) / 0.24);
    const fadeOut = 1 - smoothstep((progress - 0.58) / 0.18);
    groupRef.current.visible = progress >= 0.34 && progress < 0.76;
    groupRef.current.scale.setScalar(0.82 + regionalProgress * 0.18);
    groupRef.current.position.z =
      THREE.MathUtils.lerp(4.5, 2.35, smoothstep((progress - 0.34) / 0.24));
    groupRef.current.rotation.x = THREE.MathUtils.lerp(-0.08, -0.18, regionalProgress);
    groupRef.current.traverse((object) => {
      if (object instanceof THREE.Mesh && "opacity" in object.material) {
        object.material.opacity = Math.min(regionalProgress, fadeOut);
        object.material.transparent = true;
      }
    });
  });

  return (
    <group ref={groupRef} visible={false}>
      <mesh geometry={terrain}>
        <meshStandardMaterial
          color="#8a8067"
          roughness={0.92}
          metalness={0.02}
          vertexColors={false}
          transparent
        />
      </mesh>
      {boundaryLines.map((points, index) => (
        <line key={`boundary-${index}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array(points.flatMap((point) => point.toArray())), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#d8c99b" transparent opacity={0.9} />
        </line>
      ))}
      <mesh position={[0.7, -1.9, 0.28]} rotation={[0, 0, -0.12]}>
        <planeGeometry args={[11, 0.16]} />
        <meshBasicMaterial color="#527d88" transparent opacity={0.72} />
      </mesh>
      <mesh position={[-2.8, 0.2, 0.19]} rotation={[0, 0, 0.62]}>
        <planeGeometry args={[8.5, 0.08]} />
        <meshBasicMaterial color="#c5ad78" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}
