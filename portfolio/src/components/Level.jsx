import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Html, Float } from '@react-three/drei';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { useStore } from '../store';
import * as THREE from 'three';

// --- Assets/Models can be loaded here, using primitives for now ---

const Platform = ({ position, color, label, onClick }) => (
  <RigidBody type="fixed" position={position} colliders="cuboid">
    <mesh receiveShadow onClick={onClick}>
      <boxGeometry args={[10, 1, 10]} />
      <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
    </mesh>
    <Text position={[0, 2, 0]} fontSize={1} color="white" anchorX="center" anchorY="middle">
      {label}
    </Text>
    {/* Glow effect underneath */}
    <pointLight position={[0, -1, 0]} intensity={1} color={color} distance={15} />
  </RigidBody>
);

const InteractableObject = ({ position, label, trigger }) => {
  const openModal = useStore(state => state.openModal);

  return (
    <RigidBody type="fixed" position={position}>
       <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh onClick={() => openModal(trigger)}>
           <octahedronGeometry args={[1, 0]} />
           <meshStandardMaterial color="hotpink" wireframe />
        </mesh>
       </Float>
       <Text position={[0, 1.5, 0]} fontSize={0.5} color="hotpink">
         {label}
       </Text>
    </RigidBody>
  );
};

export function Level() {
  return (
    <group>
      {/* Central Hub - Hero */}
      <Platform position={[0, 0, 0]} color="#1e293b" label="START" />

      {/* Skills Zone */}
      <Platform position={[20, 0, 0]} color="#0f172a" label="SKILL TERMINAL" />
      <InteractableObject position={[20, 2, 0]} label="OPEN INVENTORY" trigger="skills" />

      {/* Projects Zone */}
      <Platform position={[-20, 0, 0]} color="#334155" label="ARCADE" />
      <InteractableObject position={[-20, 2, 2]} label="PROJECT A" trigger="project:1" />
      <InteractableObject position={[-22, 2, -2]} label="PROJECT B" trigger="project:2" />

      {/* Connecting Bridges */}
      <RigidBody type="fixed">
         <mesh position={[10, -0.2, 0]}>
            <boxGeometry args={[10, 0.5, 2]} />
            <meshStandardMaterial color="#475569" />
         </mesh>
         <mesh position={[-10, -0.2, 0]}>
            <boxGeometry args={[10, 0.5, 2]} />
            <meshStandardMaterial color="#475569" />
         </mesh>
      </RigidBody>

      {/* Decorative Grid Floor (Non-physical) */}
      <gridHelper args={[100, 100, 0x444444, 0x222222]} position={[0, -2, 0]} />
    </group>
  );
}
