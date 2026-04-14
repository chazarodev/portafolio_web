import { motion } from "framer-motion";
import { useMemo } from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  stack: string[];
  status?: string;
  demo?: string;
  repo?: string;
}

export default function ProjectCard({
  title,
  description,
  stack,
  status = "En desarrollo",
  demo,
  repo,
}: ProjectCardProps) {
  
  // Generamos un patrón aleatorio por tarjeta
  const flickerPattern = useMemo(() => {
    const steps = 5 + Math.floor(Math.random() * 4); // entre 5 y 8 pasos
    return Array.from({ length: steps }, () =>
      0.05 + Math.random() * 0.25 // opacidad entre 0.05 y 0.30
    );
  }, []);

  const flickerDuration = useMemo(() => 1.5 + Math.random() * 2, []); // entre 1.5 y 3.5s
  // Glitch aleatorio
  const glitchX = useMemo(() => Math.random() * 4 - 2, []); // -2px a 2px
  const glitchY = useMemo(() => Math.random() * 4 - 2, []);


  return (    
    <motion.div
        className="
          relative bg-dark-accent text-light-shades p-6 rounded-lg
          border border-dark-shades overflow-hidden
          transform --skewx-6 hover:-skew-x-3
          transition-transform duration-300
        "
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.03 }}
      >
        {/* Efecto de parpadeo tipo pantalla */}
        <motion.div
          className="absolute inset-0 bg-brand/20 pointer-events-none"
          animate={{
            opacity: flickerPattern
          }}
          transition={{
            duration: flickerDuration,
            repeat: Infinity,
            repeatType: "mirror",
            // ease: "linear",
            // times: [0, 0.2, 0.4, 0.8, 1], // Controla el ritmo irregular
          }}
        />

        {/* Líneas horizontales tipo CRT */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.08] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:100%_3px]" />

      {/* Aberración cromática (RGB split) */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          x: [0, glitchX, 0],
          y: [0, glitchY, 0],
        }}
        transition={{
          duration: 0.25 + Math.random() * 0.4,
          repeat: Infinity,
          repeatType: "mirror",
        }}
        style={{
          boxShadow: `
            1px 0 0 rgba(0,255,255,0.4),
            -1px 0 0 rgba(0,128,255,0.4)
          `,
        }}
      />

      {/* Contenido */}
      <h3 className="text-brand text-xl font-bold mb-2 skew-x-6">{title}</h3>
      <p className="text-light-accent text-sm mb-4 skew-x-6">{description}</p>

      <div className="flex flex-wrap gap-2 skew-x-6">
        {stack.map((tech) => (
          <span
            key={tech}
            className="text-xs bg-dark-shades px-2 py-1 rounded border border-brand/30"
          >
            {tech}
          </span>
        ))}
      </div>

      <p className="mt-4 text-xs text-light-accent/70 skew-x-6">
        Estado: {status}
      </p>
    </motion.div>

  );
}
