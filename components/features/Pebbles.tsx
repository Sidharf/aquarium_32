"use client";

import { pebbleField } from "@/data/mock";

export function Pebbles() {
  return (
    <group position={[0, -2.75, -0.35]}>
      {pebbleField.map((pebble) => (
        <mesh key={pebble.id} position={[pebble.x, 0, pebble.z]} scale={pebble.scale}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#c7a57b" roughness={0.88} metalness={0.02} />
        </mesh>
      ))}
      <mesh position={[0, -0.2, -0.2]}>
        <boxGeometry args={[9.8, 0.25, 1.5]} />
        <meshStandardMaterial color="#b9966c" roughness={0.95} />
      </mesh>
    </group>
  );
}
