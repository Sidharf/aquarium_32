"use client";

import { useMemo, useRef } from "react";
import { Group, Mesh } from "three";
import { useFrame } from "@react-three/fiber";
import { bubbleStream } from "@/data/mock";

export function Waterline() {
  const waterRef = useRef<Mesh>(null);
  const bubblesRef = useRef<Group>(null);

  const bubbleNodes = useMemo(
    () =>
      bubbleStream.map((bubble) => (
        <mesh key={bubble.id} position={[bubble.x, bubble.startY, bubble.z]}>
          <sphereGeometry args={[bubble.size, 12, 12]} />
          <meshStandardMaterial color="#c8f3ff" emissive="#6ed8ff" emissiveIntensity={0.35} />
        </mesh>
      )),
    [],
  );

  useFrame(({ clock }) => {
    const water = waterRef.current;
    const bubbles = bubblesRef.current;
    const t = clock.elapsedTime;

    if (water) {
      water.position.y = 2.32 + Math.sin(t * 1.9) * 0.05;
      water.rotation.z = Math.sin(t * 0.5) * 0.03;
    }

    if (bubbles) {
      bubbles.children.forEach((bubbleMesh, index) => {
        const config = bubbleStream[index];
        const span = 4;
        const y = ((config.startY + t * config.speed + 2) % span) - 2;
        bubbleMesh.position.y = y;
      });
    }
  });

  return (
    <group>
      <mesh ref={waterRef} position={[0, 2.32, 0]}>
        <boxGeometry args={[9.8, 0.24, 1.4]} />
        <meshStandardMaterial
          color="#66cfff"
          transparent
          opacity={0.72}
          roughness={0.06}
          metalness={0.15}
          emissive="#2f9be0"
          emissiveIntensity={0.28}
        />
      </mesh>
      <group ref={bubblesRef}>{bubbleNodes}</group>
    </group>
  );
}
