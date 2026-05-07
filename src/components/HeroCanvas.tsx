import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import type { Points as ThreePoints } from 'three';

function ParticleField() {
  const ref = useRef<ThreePoints>(null);
  const positions = useMemo(() => {
    const vertices = new Float32Array(650 * 3);
    for (let i = 0; i < 650; i += 1) {
      vertices[i * 3] = (Math.random() - 0.5) * 7;
      vertices[i * 3 + 1] = (Math.random() - 0.5) * 4;
      vertices[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    return vertices;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.025;
    ref.current.rotation.x = Math.sin(Date.now() * 0.00025) * 0.08;
  });

  return (
    <points ref={ref} frustumCulled>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial transparent color="#f4f1ea" size={0.008} sizeAttenuation depthWrite={false} opacity={0.55} />
    </points>
  );
}

export function HeroCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-60">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 55 }}>
        <ParticleField />
      </Canvas>
    </div>
  );
}
