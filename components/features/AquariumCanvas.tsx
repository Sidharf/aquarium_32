"use client";

import { useMemo, useRef, useState } from "react";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Mesh } from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { TankFilter } from "@/components/features/TankFilter";
import { OrangeFish } from "@/components/features/OrangeFish";
import { Shipwreck } from "@/components/features/Shipwreck";
import { BlueFish } from "@/components/features/BlueFish";
import { Waterline } from "@/components/features/Waterline";
import { Pebbles } from "@/components/features/Pebbles";
import { Plant } from "@/components/features/Plant";

function pseudoRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function WaterParticles() {
  const geometry = useMemo(() => {
    const particleGeometry = new BufferGeometry();
    const count = 900;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i += 1) {
      const xNoise = pseudoRandom(i + 1);
      const yNoise = pseudoRandom(i + 101);
      const zNoise = pseudoRandom(i + 201);
      positions[i * 3] = (xNoise - 0.5) * 9.4;
      positions[i * 3 + 1] = (yNoise - 0.1) * 5.2;
      positions[i * 3 + 2] = (zNoise - 0.5) * 1.2;
    }

    particleGeometry.setAttribute("position", new BufferAttribute(positions, 3));
    return particleGeometry;
  }, []);

  useFrame(({ clock }) => {
    const positions = geometry.getAttribute("position") as BufferAttribute;
    for (let i = 0; i < positions.count; i += 1) {
      const y = positions.getY(i) + 0.002 + Math.sin(clock.elapsedTime + i * 0.04) * 0.0006;
      positions.setY(i, y > 2.4 ? -2.6 : y);
    }
    positions.needsUpdate = true;
  });

  return (
    <points geometry={geometry}>
      <pointsMaterial
        size={0.02}
        color="#a8ecff"
        transparent
        opacity={0.35}
        blending={AdditiveBlending}
      />
    </points>
  );
}

function AquariumScene() {
  const [filterOn, setFilterOn] = useState(true);
  const [offSince, setOffSince] = useState<number | null>(null);
  const scumRef = useRef<Mesh>(null);

  useFrame(() => {
    const scum = scumRef.current;
    if (!scum) {
      return;
    }
    const material = scum.material;
    if (!("opacity" in material)) {
      return;
    }

    const targetOpacity =
      filterOn || offSince === null
        ? 0
        : Math.min(0.52, ((performance.now() / 1000 - offSince) / 10) * 0.52);

    material.opacity += (targetOpacity - material.opacity) * 0.05;
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-3, 2, 1]} intensity={0.8} color="#66d8ff" />
      <pointLight position={[4, -1.5, 1.5]} intensity={0.65} color="#4cd3a1" />

      <mesh position={[0, 0, -0.55]}>
        <boxGeometry args={[9.9, 5.8, 0.06]} />
        <meshStandardMaterial color="#5db4da" metalness={0.35} roughness={0.22} />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[9.9, 5.9, 1.3]} />
        <meshPhysicalMaterial
          color="#bceeff"
          transparent
          opacity={0.15}
          transmission={0.9}
          roughness={0.08}
          metalness={0.05}
        />
      </mesh>

      <mesh ref={scumRef} position={[0, 0, 0.58]}>
        <boxGeometry args={[9.8, 5.75, 0.01]} />
        <meshStandardMaterial
          color="#5f9f5f"
          transparent
          opacity={0}
          roughness={0.95}
          metalness={0}
        />
      </mesh>

      <WaterParticles />
      <Waterline />
      <TankFilter
        isOn={filterOn}
        onToggle={() => {
          const next = !filterOn;
          setFilterOn(next);
          if (!next) {
            setOffSince(performance.now() / 1000);
          } else {
            setOffSince(null);
          }
        }}
      />
      <BlueFish />
      <OrangeFish />
      <Shipwreck />
      <Plant />
      <Pebbles />
      <OrbitControls enablePan={false} minDistance={7.5} maxDistance={13} />
    </>
  );
}

export function AquariumCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 8.8], fov: 45 }}>
      <color attach="background" args={["#0f2740"]} />
      <fog attach="fog" args={["#0f2740", 7, 14]} />
      <AquariumScene />
    </Canvas>
  );
}
