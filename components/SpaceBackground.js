"use client";

import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

export default function SpaceBackground() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: -1 }}>
      <Canvas>
        <Stars radius={70} depth={30} count={2000} factor={4} fade />
      </Canvas>
    </div>
  );
}
