import { useEffect, useState } from "react";

export default function Showcase() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setOffset({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative w-full h-[60vh] flex items-center justify-center bg-dark-shades overflow-hidden">

      {/* Glow dinámico */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-brand)_0%,transparent_70%)] opacity-20" />

      {/* Imagen con parallax */}
      <img
        src="src/images/background-with-technology-circuit-board.png"
        alt="background-with-technology-circuit-board"
        className="
          w-70 md:w-95 
          drop-shadow-[0_0_20px_var(--color-brand)]
          transition-transform duration-75
        "
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
        }}
      />
    </section>
  );
}