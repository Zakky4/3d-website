import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Add type definitions for R3F elements to fix TS errors
declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      icosahedronGeometry: any;
      torusGeometry: any;
      meshStandardMaterial: any;
      points: any;
      sphereGeometry: any;
      pointsMaterial: any;
    }
  }
}

// Using standard geometries to ensure the code runs without external assets.
// In a real project, replace this with: const { nodes, materials } = useGLTF('/model.glb')

export const HeroArtifact: React.FC = () => {
  const group = useRef<THREE.Group>(null);
  const outerRing = useRef<THREE.Mesh>(null);
  const innerCore = useRef<THREE.Mesh>(null);
  const scroll = useScroll(); // Access scroll data from ScrollControls
  
  const [hovered, setHover] = useState(false);

  useFrame((state, delta) => {
    if (!group.current || !outerRing.current || !innerCore.current) return;

    // Scroll offsets (0 to 1 based on page position)
    const r1 = scroll.range(0 / 3, 1 / 3); // Page 1 range
    const r2 = scroll.range(1 / 3, 1 / 3); // Page 2 range
    const r3 = scroll.range(2 / 3, 1 / 3); // Page 3 range

    // --- Animation Logic ---

    // 1. General Rotation (Always spinning slowly, accelerates with scroll)
    group.current.rotation.y += delta * 0.1;
    
    // 2. Scroll Interaction: Deconstruction
    // As we scroll through page 2, expand the rings
    const expansion = THREE.MathUtils.lerp(1, 2.5, r2);
    outerRing.current.scale.setScalar(expansion);
    
    // Rotate the ring based on scroll
    outerRing.current.rotation.x = THREE.MathUtils.lerp(0, Math.PI / 2, r2);
    outerRing.current.rotation.z = THREE.MathUtils.lerp(0, Math.PI, r2);

    // 3. Scroll Interaction: Core State
    // On page 3, the core spins rapidly and moves
    innerCore.current.rotation.y += delta * (1 + r3 * 10);
    
    // Smooth dampening for mouse interaction (Parallax)
    // We use the pointer state for subtle look-at behavior
    const targetX = (state.pointer.x * Math.PI) / 10;
    const targetY = (state.pointer.y * Math.PI) / 10;
    
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetY, 4, delta);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetX + (scroll.offset * Math.PI * 2), 4, delta);

    // Color transition on hover
    const targetColor = hovered ? new THREE.Color('#00ffff') : new THREE.Color('#ff0055');
    // Note: We'd typically lerp the material color here, handled via props or ref
    if (innerCore.current.material instanceof THREE.MeshStandardMaterial) {
        innerCore.current.material.emissive.lerp(targetColor, delta * 5);
    }
  });

  return (
    <group ref={group} dispose={null}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        
        {/* Inner Core: The "Brain" */}
        <mesh 
          ref={innerCore} 
          onPointerOver={() => setHover(true)} 
          onPointerOut={() => setHover(false)}
        >
          <icosahedronGeometry args={[0.8, 1]} />
          {/* PBR Material with Transmission (Glass-like) */}
          <MeshTransmissionMaterial 
            backside
            samples={4}
            thickness={0.5}
            chromaticAberration={0.5}
            anisotropy={0.3}
            distortion={0.5}
            distortionScale={0.5}
            temporalDistortion={0.2}
            iridescence={1}
            iridescenceIOR={1}
            iridescenceThicknessRange={[0, 1400]}
            roughness={0.1}
            color="#ffffff"
            emissive="#ff0055"
            emissiveIntensity={hovered ? 2 : 0.5}
            toneMapped={false}
          />
        </mesh>

        {/* Outer Ring: The "Chassis" */}
        <mesh ref={outerRing}>
          <torusGeometry args={[1.4, 0.1, 16, 100]} />
          <meshStandardMaterial 
            color="#1a1a1a"
            metalness={0.8}
            roughness={0.2}
            emissive="#000000"
          />
        </mesh>

        {/* Decorative Particles */}
        <points>
           <sphereGeometry args={[3, 32, 32]} />
           <pointsMaterial size={0.02} color="#00ffff" transparent opacity={0.3} sizeAttenuation={true} />
        </points>

      </Float>
    </group>
  );
};