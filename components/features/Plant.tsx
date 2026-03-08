"use client";

import { useMemo, useRef } from "react";
import { Group, Vector3 } from "three";
import { useFrame } from "@react-three/fiber";
import { plantStems } from "@/data/mock";

export function Plant() {
  const groupRef = useRef<Group>(null);
  const isDraggingRef = useRef(false);
  const velocityRef = useRef(0);
  const bendRef = useRef(0);
  const targetBendRef = useRef(0);
  const leafPositions = useMemo(() => {
    return plantStems.flatMap((stem) => {
      const yStep = stem.height / 4;
      return new Array(4).fill(0).map((_, index) => {
        const y = yStep * (index + 1);
        const direction = index % 2 === 0 ? -1 : 1;
        return new Vector3(stem.x + direction * 0.18, y, -0.05);
      });
    });
  }, []);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) {
      return;
    }

    if (!isDraggingRef.current) {
      const naturalTarget = Math.sin(clock.elapsedTime * 1.2) * 0.22;
      targetBendRef.current += (naturalTarget - targetBendRef.current) * 0.05;
      velocityRef.current += (targetBendRef.current - bendRef.current) * 0.08;
      velocityRef.current *= 0.9;
      bendRef.current += velocityRef.current;
    } else {
      bendRef.current += (targetBendRef.current - bendRef.current) * 0.2;
    }

    group.rotation.z = bendRef.current;
  });

  return (
    <group
      ref={groupRef}
      position={[4.25, -2.6, -0.1]}
      onPointerDown={(event) => {
        event.stopPropagation();
        isDraggingRef.current = true;
      }}
      onPointerMove={(event) => {
        if (!isDraggingRef.current) {
          return;
        }
        event.stopPropagation();
        targetBendRef.current = Math.max(-0.8, Math.min(0.8, event.point.x - 4.25));
      }}
      onPointerUp={(event) => {
        event.stopPropagation();
        isDraggingRef.current = false;
        velocityRef.current = -targetBendRef.current * 0.2;
      }}
      onPointerOut={() => {
        if (isDraggingRef.current) {
          isDraggingRef.current = false;
          velocityRef.current = -targetBendRef.current * 0.2;
        }
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "grab";
      }}
      onPointerLeave={() => {
        document.body.style.cursor = "default";
      }}
    >
      {plantStems.map((stem) => (
        <mesh key={stem.id} position={[stem.x, stem.height / 2, 0]}>
          <cylinderGeometry args={[0.04, 0.09, stem.height, 12]} />
          <meshStandardMaterial color="#3fa95b" roughness={0.65} />
        </mesh>
      ))}
      {leafPositions.map((leafPosition, index) => (
        <mesh key={`leaf-${index}`} position={leafPosition.toArray()} rotation={[0, 0, 0.4]}>
          <coneGeometry args={[0.16, 0.42, 10]} />
          <meshStandardMaterial color="#57c76f" roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}
