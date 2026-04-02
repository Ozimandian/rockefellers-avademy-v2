import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface StarFieldProps {
  onEnter?: () => void;
}

function Stars({ speed }: { speed: number }) {
  const meshRef = useRef<THREE.Points>(null);
  
  const count = 2000;
  const positions = new Float32Array(count * 3);
  const velocities = new Float32Array(count);
  
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 100;
    positions[i3 + 1] = (Math.random() - 0.5) * 100;
    positions[i3 + 2] = (Math.random() - 0.5) * 100;
    velocities[i] = Math.random() * 0.5 + 0.1;
  }
  
  useFrame((_, delta) => {
    if (!meshRef.current) return;
    
    const positionArray = meshRef.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positionArray[i3 + 2] += velocities[i] * speed * delta * 10;
      
      if (positionArray[i3 + 2] > 50) {
        positionArray[i3 + 2] = -50;
        positionArray[i3] = (Math.random() - 0.5) * 100;
        positionArray[i3 + 1] = (Math.random() - 0.5) * 100;
      }
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });
  
  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#ffffff"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function WarpEffect({ active }: { active: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  
  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;
  
  const fragmentShader = `
    uniform float uTime;
    uniform float uIntensity;
    varying vec2 vUv;
    
    void main() {
      vec2 center = vec2(0.5, 0.5);
      vec2 uv = vUv - center;
      float dist = length(uv);
      float angle = atan(uv.y, uv.x);
      
      float streaks = sin(angle * 20.0 + uTime * 5.0) * 0.5 + 0.5;
      float radial = smoothstep(0.0, 0.5, dist) * (1.0 - smoothstep(0.3, 0.5, dist));
      
      vec3 color = vec3(1.0, 0.0, 0.2) * streaks * radial * uIntensity;
      float alpha = radial * uIntensity;
      
      gl_FragColor = vec4(color, alpha);
    }
  `;
  
  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });
  
  return (
    <mesh ref={meshRef} position={[0, 0, -10]}>
      <planeGeometry args={[100, 100]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 },
          uIntensity: { value: active ? 1 : 0 }
        }}
        transparent
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function Scene({ isWarping }: { isWarping: boolean }) {
  return (
    <>
      <Stars speed={isWarping ? 5 : 0.2} />
      <WarpEffect active={isWarping} />
    </>
  );
}

export default function StarField({ onEnter }: StarFieldProps) {
  const [isWarping, setIsWarping] = useState(false);
  const [showContent, setShowContent] = useState(true);
  
  const handleEnter = () => {
    setIsWarping(true);
    setTimeout(() => {
      setShowContent(false);
      setTimeout(() => {
        onEnter?.();
      }, 500);
    }, 2000);
  };
  
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        className="absolute inset-0"
      >
        <Scene isWarping={isWarping} />
      </Canvas>
      
      {showContent && (
        <div 
          className={`absolute inset-0 flex flex-col items-center justify-center z-10 transition-opacity duration-500 ${isWarping ? 'opacity-0' : 'opacity-100'}`}
        >
          {/* Corner Frames */}
          <div className="corner-frame corner-frame-tl" />
          <div className="corner-frame corner-frame-tr" />
          <div className="corner-frame corner-frame-bl" />
          <div className="corner-frame corner-frame-br" />
          
          {/* Main Content */}
          <div className="text-center px-4">
            <h1 
              className="glitch text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-wider"
              data-text="ROCKEFELLERS"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              <span className="text-white">ROCKEFELLERS</span>
            </h1>
            
            <h2 
              className="text-xl md:text-2xl lg:text-3xl mb-2 tracking-[0.3em] text-[#ff0033]"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              ACADEMY
            </h2>
            
            <p 
              className="text-sm md:text-base tracking-[0.2em] text-white/60 mb-12"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              ОТДЕЛ №1 • ЦИФРОВОЙ ДИАЛОГ
            </p>
            
            <button
              onClick={handleEnter}
              className="araska-btn pulse-red"
              disabled={isWarping}
            >
              Войти в систему
            </button>
          </div>
          
          {/* Bottom Status */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <p 
              className="text-xs tracking-[0.3em] text-white/40 terminal-text"
              style={{ fontFamily: 'Rajdhani, monospace' }}
            >
              SYSTEM://INITIALIZING...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
