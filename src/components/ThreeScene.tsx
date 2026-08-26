import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Particle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  size: number;
  opacity: number;
}

const Particles: React.FC<{ count?: number }> = ({ count = 100 }) => {
  const mesh = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const temp: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const position = new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      );
      const velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02
      );
      temp.push({
        position,
        velocity,
        size: Math.random() * 0.05 + 0.02,
        opacity: Math.random() * 0.5 + 0.3
      });
    }
    return temp;
  }, [count]);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    particles.forEach((p, i) => {
      pos[i * 3] = p.position.x;
      pos[i * 3 + 1] = p.position.y;
      pos[i * 3 + 2] = p.position.z;
    });
    return pos;
  }, [particles, count]);

  useFrame(() => {
    if (!mesh.current) return;
    
    const positionAttribute = mesh.current.geometry.getAttribute('position');
    particles.forEach((p, i) => {
      p.position.add(p.velocity);
      
      if (Math.abs(p.position.x) > 10) p.velocity.x *= -1;
      if (Math.abs(p.position.y) > 10) p.velocity.y *= -1;
      if (Math.abs(p.position.z) > 10) p.velocity.z *= -1;
      
      positionAttribute.setXYZ(i, p.position.x, p.position.y, p.position.z);
    });
    positionAttribute.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#10B981"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const LiquidOrb: React.FC<{ position: [number, number, number]; color: string; scale?: number }> = ({ 
  position, 
  color,
  scale = 1 
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const time = clock.getElapsedTime();
    meshRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.2;
    meshRef.current.scale.setScalar(scale + Math.sin(time * 0.3) * 0.1);
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.3}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
};

const Scene: React.FC = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#10B981" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0EA5E9" />
      
      <Particles count={150} />
      
      <LiquidOrb position={[3, 2, -2]} color="#10B981" scale={1.5} />
      <LiquidOrb position={[-3, -1, -3]} color="#0EA5E9" scale={1.2} />
      <LiquidOrb position={[0, 3, -4]} color="#F59E0B" scale={0.8} />
    </>
  );
};

const ThreeScene: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};

export default ThreeScene;
