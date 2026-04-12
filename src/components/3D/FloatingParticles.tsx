import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function FloatingParticles({ color }: { color: string }) {
  const ref = useRef<THREE.Points | null>(null);
  const materialRef = useRef<THREE.PointsMaterial | null>(null);

  // Generar posiciones aleatorias
  const particles = useMemo(() => {
    const count = 200;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }

    return positions;
  }, []);

  // 🔥 Actualizar material cuando cambia el color
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.color = new THREE.Color(color);
      materialRef.current.needsUpdate = true;
    }
  }, [color]);

  // Animación
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!ref.current) return;

    ref.current.rotation.y = t * 0.05;
    ref.current.rotation.x = Math.sin(t * 0.1) * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        ref={materialRef}
        size={0.06}
        color={color}
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}