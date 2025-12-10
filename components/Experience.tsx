import React from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Environment, PerspectiveCamera, Stars } from '@react-three/drei';
import { HeroArtifact } from './HeroArtifact';
import { Overlay } from './Overlay';
import { Effects } from './Effects';

// Add type definitions for R3F elements to fix TS errors
declare global {
  namespace JSX {
    interface IntrinsicElements {
      color: any;
      ambientLight: any;
      spotLight: any;
    }
  }
}

export const Experience: React.FC = () => {
  return (
    <div className="canvas-container">
      <Canvas
        shadows
        dpr={[1, 2]} // Optimization for pixel ratio
        gl={{ antialias: false, toneMappingExposure: 1.5 }} // Disable default antialias for EffectComposer
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        
        {/* Lighting & Environment */}
        <color attach="background" args={['#050505']} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={10} castShadow />
        <Environment preset="city" />
        
        {/* Background Elements */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        {/* Scroll Logic */}
        {/* pages = 3 implies the scroll area is 300vh */}
        <ScrollControls pages={3} damping={0.25}>
          
          {/* 3D Content controlled by scroll */}
          <HeroArtifact />
          
          {/* HTML Overlay Content */}
          <Overlay />
          
        </ScrollControls>

        {/* Post Processing */}
        <Effects />
        
      </Canvas>
      
      {/* Constant UI elements (Nav, etc) that stay fixed regardless of R3F ScrollControls */}
      <nav className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 pointer-events-none">
         <div className="text-white font-bold text-xl tracking-widest pointer-events-auto cursor-pointer">
            N/G
         </div>
         <div className="flex gap-4 pointer-events-auto">
            <button className="text-xs text-gray-400 hover:text-white uppercase tracking-widest transition-colors">Menu</button>
         </div>
      </nav>
      
      <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
        <div className="text-[10px] text-gray-600 font-mono">
            V.1.0.4 // STABLE
        </div>
      </div>
    </div>
  );
};