import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

export default function OrbitingRings() {
  const ring1 = useRef<Mesh | null>(null);
  const ring2 = useRef<Mesh | null>(null);
  const ring3 = useRef<Mesh | null>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (ring1.current) {
      ring1.current.rotation.x = t * 0.4;
      ring1.current.rotation.y = t * 0.2;
    }

    if (ring2.current) {
      ring2.current.rotation.x = -t * 0.3;
      ring2.current.rotation.z = t * 0.4;
    }

    if (ring3.current) {
      ring3.current.rotation.y = t * 0.5;
      ring3.current.rotation.z = -t * 0.3;
    }
  });

  return (
    <group>
      {/* Anillo 1 */}
      <mesh ref={ring1}>
        <torusGeometry args={[2.2, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#58a6ff"
          emissive="#58a6ff"
          emissiveIntensity={0.6}
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>

      {/* Anillo 2 */}
      <mesh ref={ring2}>
        <torusGeometry args={[2.8, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#3fb950"
          emissive="#3fb950"
          emissiveIntensity={0.5}
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>

      {/* Anillo 3 */}
      <mesh ref={ring3}>
        <torusGeometry args={[3.4, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#58a6ff"
          emissive="#58a6ff"
          emissiveIntensity={0.4}
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}