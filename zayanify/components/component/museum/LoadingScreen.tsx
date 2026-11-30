
"use client";

import { Html } from "@react-three/drei";

export default function LoadingScreen() {
  return (
    <Html center>
      <div className="museum-loader">
        <div className="museum-loader-ring" />
        <span>LOADING THE EXHIBITION</span>
      </div>
    </Html>
  );
}
