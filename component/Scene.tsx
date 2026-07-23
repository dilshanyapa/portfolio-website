'use client';
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

function Satellite() {
  const group = useRef<THREE.Group>(null!);

  useFrame((state) => {

    group.current.rotation.y = state.clock.elapsedTime * 0.2;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={group}>

        <mesh>
          <boxGeometry args={[1, 1, 1.5]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
        </mesh>


        <mesh position={[-1.2, 0, 0]}>
          <boxGeometry args={[1.5, 0.1, 1]} />
          <meshStandardMaterial color="#ffd700" metalness={0.6} />
        </mesh>
        <mesh position={[1.2, 0, 0]}>
          <boxGeometry args={[1.5, 0.1, 1]} />
          <meshStandardMaterial color="#ffd700" metalness={0.6} />
        </mesh>


        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.5]} />
          <meshBasicMaterial color="#00f3ff" />
        </mesh>
      </group>
    </Float>
  );
}

function MovingStars() {
  const stars = useRef<any>(null!);
  useFrame(() => {
    stars.current.rotation.z += 0.001;
  });
  return <Stars ref={stars} radius={100} depth={50} count={5000} factor={4} fade speed={2} />;
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 6] }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <MovingStars />
      <Satellite />
    </Canvas>
  );
}