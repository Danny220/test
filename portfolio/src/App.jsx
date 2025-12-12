import React, { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { KeyboardControls, OrbitControls, Environment, Stars } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { Player } from './components/Player';
import { Level } from './components/Level';
import { UI } from './components/UI';
import { useStore } from './store';

// Keyboard mapping
const keyboardMap = [
  { name: 'forward', keys: ['ArrowUp', 'w', 'W'] },
  { name: 'backward', keys: ['ArrowDown', 's', 'S'] },
  { name: 'left', keys: ['ArrowLeft', 'a', 'A'] },
  { name: 'right', keys: ['ArrowRight', 'd', 'D'] },
  { name: 'jump', keys: ['Space'] },
];

function Game() {
  const graphicsQuality = useStore((state) => state.graphicsQuality);

  return (
    <Canvas shadows camera={{ fov: 45, position: [0, 5, 10] }}>
      <color attach="background" args={['#050505']} />

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Environment */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Environment preset="city" />

      {/* Physics World */}
      <Physics gravity={[0, -10, 0]}>
         <Player />
         <Level />
      </Physics>

      {/* Post Processing - "Maximum Crazy" Visuals */}
      {graphicsQuality !== 'low' && (
        <EffectComposer disableNormalPass>
           <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} />
           <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={[0.002, 0.002]} />
           <Noise opacity={0.02} />
        </EffectComposer>
      )}
    </Canvas>
  );
}

function App() {
  // Ensure we mount properly
  const [mounted, setMounted] = React.useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="w-full h-screen bg-black">
      <KeyboardControls map={keyboardMap}>
         {/* The 3D Game Layer */}
         <div className="absolute inset-0 z-0">
           <Suspense fallback={<div className="text-white text-center mt-20 font-mono">LOADING WORLD...</div>}>
             <Game />
           </Suspense>
         </div>

         {/* The UI Overlay Layer */}
         <div className="absolute inset-0 z-10 pointer-events-none">
            <UI />
         </div>
      </KeyboardControls>
    </div>
  );
}

export default App;
