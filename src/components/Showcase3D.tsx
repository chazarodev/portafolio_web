import { useFrame, Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei"
import { Suspense, useEffect, useRef } from "react";
import type { Mesh } from "three"
import OrbitingRings from "./3D/OrbitingRings";
import FloatingParticles from "./3D/FloatingParticles";

function FloatingCube() {
    const ref = useRef<Mesh | null>(null);
    const mouse = useRef({ x:0, y:0});

    //Capturar movimiento del mouse
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2; // rango -1 a 1
            mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2; 
        }

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove)
    }, []);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if(!ref.current) return;

        //Animación base
        ref.current.rotation.x = t * 0.4;
        ref.current.rotation.y = t * 0.6;
        ref.current.position.y = Math.sin(t) * 0.2;

        //Parallax suave
        ref.current.rotation.x += mouse.current.y * 0.3;
        ref.current.rotation.y += mouse.current.x * 0.3;

        ref.current.position.x = mouse.current.x * 0.4
        ref.current.position.z = mouse.current.y * 0.4
    });

    return (
        <mesh ref={ref} castShadow>
            <boxGeometry  args={[1.5, 1.5, 1.5]}/>
            <meshStandardMaterial 
                color="#58a6ff"
                emissive="#58a6ff"
                emissiveIntensity={0.4}
                metalness={0.4}
                roughness={0.2}
            />
        </mesh>
    );
}


export default function Showcase3D() {
  return (
    <section className="relative w-full h-[60vh] bg-[#0d1117] flex items-center justify-center overflow-hidden">
        {/* Glow de fondo */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(88,166,255,0.18),transparent_70%)]" />

        <Canvas
            shadows
            camera={{position: [0,0,6], fov: 45}}
            className="relative w-full h-full"
        >
            <color attach="background" args={["#02040a"]} />

            {/* Luces */}
            <ambientLight intensity={0.3}/>
            <directionalLight 
                position={[4, 6, 4]}
                intensity={1.2}
                castShadow
                color={"#58a6ff"}
            />

            <Suspense fallback>
                <FloatingCube />
                <OrbitingRings />
                <FloatingParticles />
                <OrbitControls 
                    enablePan={false}
                    enableZoom={false}
                    autoRotate
                    autoRotateSpeed={0.8}
                />
            </Suspense>
        </Canvas>
    </section>
  )
}
