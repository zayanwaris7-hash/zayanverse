
"use client";

import { useGLTF } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

export default function Statue() {
  const { scene: originalScene } = useGLTF(
    "/models/zayan-statue.glb"
  );

  const statue = useMemo(() => {
    const scene = originalScene.clone(true);

    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());

    const targetHeight = 3.4;
    const scaleFactor = targetHeight / size.y;

    scene.scale.setScalar(scaleFactor);

    const scaledBox = new THREE.Box3().setFromObject(scene);
    const center = scaledBox.getCenter(new THREE.Vector3());

    scene.position.x -= center.x;
    scene.position.z -= center.z;
    scene.position.y -= scaledBox.min.y;
    scene.position.y += -1.39;

    // Change statue materials
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;

        child.material = new THREE.MeshStandardMaterial({
          color: "#B08D57",
          metalness: 0.75,
          roughness: 0.3,
        });
      }
    });

    return scene;
  }, [originalScene]);

  return <primitive object={statue} />;
}

useGLTF.preload("/models/zayan-statue.glb");
