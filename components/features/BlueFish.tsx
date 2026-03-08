"use client";

import { useRef, useState } from "react";
import { Group } from "three";
import { useFrame } from "@react-three/fiber";

export function BlueFish() {
  const fishRef = useRef<Group>(null);
  const [isStartled, setIsStartled] = useState(false);
  const startledUntilRef = useRef(0);

  useFrame(({ clock }) => {
    const fish = fishRef.current;
    if (!fish) {
      return;
    }

    const now = clock.elapsedTime;
    if (isStartled && now > startledUntilRef.current) {
      setIsStartled(false);
    }

    const swimRate = isStartled ? 5.8 : 1.1;
    const wriggle = isStartled ? 0.28 : 0.06;
    fish.position.x = Math.sin(now * 0.7) * 1.1;
    fish.position.y = Math.sin(now * 0.9) * 0.22;
    fish.position.z = Math.cos(now * 0.75) * 0.3;
    fish.rotation.y = Math.sin(now * swimRate) > 0 ? 0.2 : Math.PI + 0.2;
    fish.rotation.z = Math.sin(now * swimRate * 2) * wriggle;
  });

  return (
    <group
      ref={fishRef}
      onClick={(event) => {
        event.stopPropagation();
        startledUntilRef.current = performance.now() / 1000 + 3;
        setIsStartled(true);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "default";
      }}
    >
      <mesh>
        <sphereGeometry args={[0.48, 28, 28]} />
        <meshStandardMaterial color="#143d8a" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={[-0.53, 0.03, 0]} rotation={[0, 0, 0.1]}>
        <coneGeometry args={[0.24, 0.48, 16]} />
        <meshStandardMaterial color="#ffe56b" roughness={0.45} />
      </mesh>
      <mesh position={[0.2, 0.18, 0]} rotation={[0.15, 0, 0.3]}>
        <coneGeometry args={[0.14, 0.34, 16]} />
        <meshStandardMaterial color="#ffef8a" roughness={0.45} />
      </mesh>
      <mesh position={[0.18, -0.2, 0]} rotation={[-0.15, 0, -0.3]}>
        <coneGeometry args={[0.14, 0.34, 16]} />
        <meshStandardMaterial color="#ffef8a" roughness={0.45} />
      </mesh>
      <mesh position={[0.2, 0.1, 0.38]}>
        <sphereGeometry args={[isStartled ? 0.075 : 0.055, 18, 18]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.28, 0.1, 0.38]}>
        <sphereGeometry args={[isStartled ? 0.075 : 0.055, 18, 18]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.21, 0.1, 0.43]}>
        <sphereGeometry args={[0.022, 12, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0.29, 0.1, 0.43]}>
        <sphereGeometry args={[0.022, 12, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}
