"use client";

import { useRef } from "react";
import { Group } from "three";
import { useFrame } from "@react-three/fiber";
import { orangeFishSchool } from "@/data/mock";

export function OrangeFish() {
  const fishRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    const fish = fishRef.current;
    if (!fish) {
      return;
    }
    const lead = orangeFishSchool[0];
    const t = clock.elapsedTime * lead.speed + lead.phase;
    fish.position.x = 3 + Math.sin(t) * 1.05;
    fish.position.y = -1.3 + Math.cos(t * 1.4) * lead.amplitude;
    fish.position.z = Math.sin(t * 0.6) * 0.25;
    fish.rotation.y = Math.sin(t + 1.2) > 0 ? 0.15 : Math.PI + 0.15;
    fish.rotation.z = Math.sin(t * 4.4) * 0.07;
  });

  return (
    <group ref={fishRef} position={[3, -1.3, 0]}>
      <mesh>
        <sphereGeometry args={[0.42, 28, 28]} />
        <meshStandardMaterial color="#ff7b3f" roughness={0.55} metalness={0.08} />
      </mesh>
      <mesh position={[-0.04, 0, 0.37]}>
        <torusGeometry args={[0.2, 0.08, 12, 40]} />
        <meshStandardMaterial color="#fff5ea" roughness={0.5} />
      </mesh>
      <mesh position={[0.22, 0, 0.32]}>
        <torusGeometry args={[0.17, 0.07, 12, 40]} />
        <meshStandardMaterial color="#fff5ea" roughness={0.5} />
      </mesh>
      <mesh position={[-0.48, 0.03, 0]} rotation={[0, 0, 0.1]}>
        <coneGeometry args={[0.2, 0.42, 20]} />
        <meshStandardMaterial color="#ff8f58" roughness={0.5} />
      </mesh>
      <mesh position={[0.1, 0.2, 0]} rotation={[0.1, 0, 0.4]}>
        <coneGeometry args={[0.12, 0.3, 16]} />
        <meshStandardMaterial color="#ff9b64" roughness={0.5} />
      </mesh>
      <mesh position={[0.16, -0.18, 0]} rotation={[-0.1, 0, -0.4]}>
        <coneGeometry args={[0.1, 0.26, 16]} />
        <meshStandardMaterial color="#ff9b64" roughness={0.5} />
      </mesh>
      <mesh position={[0.2, 0.1, 0.34]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0.26, 0.1, 0.34]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}
