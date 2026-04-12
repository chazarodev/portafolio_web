import { useFrame, Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import type { Mesh } from "three";
import OrbitingRings from "./3D/OrbitingRings";
import FloatingParticles from "./3D/FloatingParticles";
import { useTheme } from "../hooks/useTheme";

/* -------------------------------------------------------
   FLOATING CUBE — reactivo al tema
------------------------------------------------------- */
function FloatingCube({ colorBrand }: { colorBrand: string }) {
  const ref = useRef<Mesh | null>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const mouse = useRef({ x: 0, y: 0 });

  // Capturar movimiento del mouse
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Actualizar material cuando cambia el color
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.color = new THREE.Color(colorBrand);
      materialRef.current.emissive = new THREE.Color(colorBrand);
      materialRef.current.needsUpdate = true;
    }
  }, [colorBrand]);

  // Animación + parallax
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!ref.current) return;

    ref.current.rotation.x = t * 0.4 + mouse.current.y * 0.3;
    ref.current.rotation.y = t * 0.6 + mouse.current.x * 0.3;

    ref.current.position.y = Math.sin(t) * 0.2;
    ref.current.position.x = mouse.current.x * 0.4;
    ref.current.position.z = mouse.current.y * 0.4;
  });

  return (
    <mesh ref={ref} castShadow>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial
        ref={materialRef}
        color={colorBrand}
        emissive={colorBrand}
        emissiveIntensity={0.4}
        metalness={0.4}
        roughness={0.2}
      />
    </mesh>
  );
}

/* -------------------------------------------------------
   SHOWCASE 3D — versión final
------------------------------------------------------- */
export default function Showcase3D() {
  const { theme } = useTheme();

  // 🎨 Paleta dinámica según el tema
  const colors: Record<
    "light" | "dark",
    {
      bg: string;
      brand: string;
      accent: string;
      glow: string;
    }
  > = {
    light: {
      bg: "#f7f9fc",
      brand: "#3ecf8e", // verde menta
      accent: "#8a9bab", // acento claro
      glow: "#3ecf8e",
    },
    dark: {
      bg: "#05070a",
      brand: "#58a6ff", // azul eléctrico
      accent: "#9fbad1", // acento oscuro
      glow: "#58a6ff",
    },
  };

  const current = colors[theme];

  return (
    <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden">

      {/* Glow dinámico */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at center, ${current.glow} 0%, transparent 70%)`,
        }}
      />

      <Canvas
        shadows
        camera={{ position: [0, 0, 6], fov: 45 }}
        className="relative w-full h-full"
      >
        {/* Fondo dinámico */}
        <color attach="background" args={[current.bg]} />

        {/* Luces */}
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.2}
          castShadow
          color={current.brand}
        />

        <Suspense fallback={null}>
          <FloatingCube colorBrand={current.brand} />

          <OrbitingRings
            colorBrand={current.brand}
            colorAccent={current.accent}
          />

          <FloatingParticles color={current.accent} />

          <OrbitControls
            enablePan={false}
            enableZoom={false}
            autoRotate
            autoRotateSpeed={0.8}
          />
        </Suspense>
      </Canvas>
    </section>
  );
}