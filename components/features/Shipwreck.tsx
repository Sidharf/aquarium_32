"use client";

import { Text } from "@react-three/drei";

export function Shipwreck() {
  return (
    <group position={[-3.3, -2.35, -0.25]} rotation={[0.08, 0.2, 0.12]}>
      <mesh>
        <boxGeometry args={[2.2, 0.78, 0.92]} />
        <meshStandardMaterial color="#7f5b3f" roughness={0.85} metalness={0.12} />
      </mesh>
      <mesh position={[0.65, 0.42, 0]}>
        <boxGeometry args={[0.9, 0.5, 0.92]} />
        <meshStandardMaterial color="#6f4e36" roughness={0.85} />
      </mesh>
      <mesh position={[-0.7, 0.38, 0.15]} rotation={[0.2, 0.4, -0.24]}>
        <boxGeometry args={[1, 0.18, 0.15]} />
        <meshStandardMaterial color="#533c2a" roughness={0.8} />
      </mesh>
      <Text
        position={[0.15, 0.1, 0.49]}
        fontSize={0.22}
        color="#111111"
        anchorX="center"
        anchorY="middle"
      >
        seabench
      </Text>
    </group>
  );
}
