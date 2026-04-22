'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState, useEffect } from 'react';

const ParticleField = () => {
  const pointsRef = useRef(null);

  const particlesCount = 2000;
  const [positions, setPositions] = useState(null);

  useEffect(() => {
    const array = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
        array[i] = (Math.random() - 0.5) * 20; // Spread over 20 units
    }
    setPositions(array);
  }, [particlesCount]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
        pointsRef.current.rotation.y += delta * 0.03;
        pointsRef.current.rotation.x += delta * 0.01;
    }
  });

  if (!positions) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.015} color="#3b82f6" transparent opacity={0.6} sizeAttenuation={true} />
    </points>
  );
};

export const ThreeBackground = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
      <ParticleField />
    </Canvas>
  );
};
