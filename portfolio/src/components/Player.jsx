import React, { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import { RigidBody, CapsuleCollider, useRapier } from '@react-three/rapier';
import * as THREE from 'three';
import { useStore } from '../store';

const SPEED = 5;
const JUMP_FORCE = 5;

export function Player() {
  const body = useRef();
  const [subscribeKeys, getKeys] = useKeyboardControls();
  const { camera } = useThree();
  const { rapier, world } = useRapier();
  const setSection = useStore((state) => state.setSection);

  useFrame((state, delta) => {
    if (!body.current) return;

    const { forward, backward, left, right, jump } = getKeys();

    // Movement logic
    const velocity = body.current.linvel();
    const cameraDirection = new THREE.Vector3();
    camera.getWorldDirection(cameraDirection);
    cameraDirection.y = 0;
    cameraDirection.normalize();

    const cameraRight = new THREE.Vector3();
    cameraRight.crossVectors(cameraDirection, new THREE.Vector3(0, 1, 0));

    const moveDirection = new THREE.Vector3();
    if (forward) moveDirection.add(cameraDirection);
    if (backward) moveDirection.sub(cameraDirection);
    if (right) moveDirection.add(cameraRight);
    if (left) moveDirection.sub(cameraRight);

    moveDirection.normalize().multiplyScalar(SPEED);

    body.current.setLinvel({ x: moveDirection.x, y: velocity.y, z: moveDirection.z }, true);

    // Jump
    if (jump && Math.abs(velocity.y) < 0.1) {
       body.current.applyImpulse({ x: 0, y: JUMP_FORCE, z: 0 }, true);
    }

    // Camera Follow
    const bodyPos = body.current.translation();
    const cameraTarget = new THREE.Vector3(bodyPos.x, bodyPos.y + 2, bodyPos.z);

    // Smooth camera lerp
    const currentPos = camera.position;
    const offset = new THREE.Vector3(0, 5, 10); // Third person offset
    const desiredPos = new THREE.Vector3(bodyPos.x + offset.x, bodyPos.y + offset.y, bodyPos.z + offset.z);

    camera.position.lerp(desiredPos, 0.1);
    camera.lookAt(cameraTarget);

    // Section Detection (Simple proximity check)
    // In a real game we'd use collision sensors, but distance is cheap
    if (Math.abs(bodyPos.x) < 5 && Math.abs(bodyPos.z) < 5) setSection('hero');
    else if (Math.abs(bodyPos.x - 20) < 5) setSection('skills');
    else if (Math.abs(bodyPos.x + 20) < 5) setSection('projects');
  });

  return (
    <RigidBody ref={body} colliders={false} enabledRotations={[false, false, false]} position={[0, 5, 0]}>
      <CapsuleCollider args={[0.5, 0.5]} />
      <mesh castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.5} />
      </mesh>
      <pointLight intensity={2} distance={5} color="#22d3ee" />
    </RigidBody>
  );
}
