"use client";

import { useRef } from "react";
import { Group, Mesh } from "three";
import { useFrame } from "@react-three/fiber";

type TankFilterProps = {
  isOn: boolean;
  onToggle: () => void;
};

export function TankFilter({ isOn, onToggle }: TankFilterProps) {
  const groupRef = useRef<Group>(null);
  const switchRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    const toggle = switchRef.current;
    if (!group || !toggle) {
      return;
    }
    group.position.y = 1.5 + Math.sin(clock.elapsedTime * 0.8) * 0.02;
    toggle.rotation.x = isOn ? -0.45 : 0.45;
  });

  return (
    <group ref={groupRef} position={[-4, 1.4, 0.45]}>
      <mesh position={[0, -1.2, 0]}>
        <boxGeometry args={[0.58, 2.2, 0.5]} />
        <meshStandardMaterial color="#8a949d" metalness={0.9} roughness={0.2} />
      </mesh>

      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[0.78, 0.46, 0.72]} />
        <meshStandardMaterial color="#6e7781" metalness={0.85} roughness={0.25} />
      </mesh>

      <mesh
        ref={switchRef}
        position={[0, 0.42, 0.22]}
        onClick={onToggle}
        onPointerOver={(event) => {
          event.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "default";
        }}
      >
        <boxGeometry args={[0.2, 0.14, 0.45]} />
        <meshStandardMaterial color={isOn ? "#4CD3A1" : "#FF8A65"} />
      </mesh>

      <mesh position={[0.22, -0.1, 0.27]}>
        <cylinderGeometry args={[0.04, 0.04, 0.7, 12]} />
        <meshStandardMaterial color="#56606b" metalness={0.8} roughness={0.4} />
      </mesh>

      <mesh position={[0.15, -0.45, 0.27]} rotation={[0, 0, -0.3]}>
        <coneGeometry args={[0.09, 0.24, 16]} />
        <meshStandardMaterial color="#89f0dc" emissive="#2abf9f" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}
