import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Mesh, MeshStandardMaterial } from "three";

export default function OrbitingRings({
  colorBrand,
  colorAccent,
}: {
  colorBrand: string;
  colorAccent: string;
}) {
  const ring1 = useRef<Mesh | null>(null);
  const ring2 = useRef<Mesh | null>(null);
  const ring3 = useRef<Mesh | null>(null);

  const mat1 = useRef<MeshStandardMaterial | null>(null);
  const mat2 = useRef<MeshStandardMaterial | null>(null);
  const mat3 = useRef<MeshStandardMaterial | null>(null);

  // Actualizar materiales cuando cambian los colores
  useEffect(() => {
    if (mat1.current) {
      mat1.current.color = new THREE.Color(colorBrand);
      mat1.current.emissive = new THREE.Color(colorBrand);
      mat1.current.needsUpdate = true;
    }

    if (mat2.current) {
      mat2.current.color = new THREE.Color(colorAccent);
      mat2.current.emissive = new THREE.Color(colorAccent);
      mat2.current.needsUpdate = true;
    }

    if (mat3.current) {
      mat3.current.color = new THREE.Color(colorBrand);
      mat3.current.emissive = new THREE.Color(colorBrand);
      mat3.current.needsUpdate = true;
    }
  }, [colorBrand, colorAccent]);

  // Animación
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
      {/* Anillo 1 — Brand */}
      <mesh ref={ring1}>
        <torusGeometry args={[2.2, 0.03, 16, 100]} />
        <meshStandardMaterial
          ref={mat1}
          color={colorBrand}
          emissive={colorBrand}
          emissiveIntensity={0.6}
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>

      {/* Anillo 2 — Accent */}
      <mesh ref={ring2}>
        <torusGeometry args={[2.8, 0.03, 16, 100]} />
        <meshStandardMaterial
          ref={mat2}
          color={colorAccent}
          emissive={colorAccent}
          emissiveIntensity={0.4}
          metalness={0.3}
          roughness={0.25}
        />
      </mesh>

      {/* Anillo 3 — Brand suave */}
      <mesh ref={ring3}>
        <torusGeometry args={[3.4, 0.03, 16, 100]} />
        <meshStandardMaterial
          ref={mat3}
          color={colorBrand}
          emissive={colorBrand}
          emissiveIntensity={0.3}
          metalness={0.3}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}