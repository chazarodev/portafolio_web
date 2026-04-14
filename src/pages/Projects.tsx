import SectionTitle from "../components/ui/SectionTitle";
import ProjectCard from "../components/dashboard/ProjectCard";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section className="pt-28 w-full bg-dark-shades py-24 px-6 md:px-12 min-h-screen">
      <div className="max-w-6xl mx-auto">

        {/* Título */}
        <SectionTitle>Proyectos</SectionTitle>

        {/* Grid de proyectos */}
        <motion.div
          className="
            grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 
            gap-8 mt-12
          "
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
              },
            },
          }}
        >
          <ProjectCard
            title="Sistema de facturación CFDI 4.0"
            description="Plataforma SaaS para gestionar facturas XML, validación SAT y panel administrativo."
            stack={["React", "TypeScript", "Node.js", "MySQL", "Tailwind", "Python"]}
            status="Planeación"
          />
          <ProjectCard
            title="Portfolio 3D Developer"
            description="Mi portafolio personal con estética CRT, efectos 3D y modo oscuro/claro."
            stack={["React", "R3F", "Tailwind", "Framer Motion"]}
            status="En desarrollo"
          />
          <ProjectCard
            title="Dashboard de Análisis de Datos"
            description="Interfaz para visualizar métricas, gráficos y reportes en tiempo real."
            stack={["React", "D3.js", "Vite", "Tailwind"]}
            status="Prototipo"
            />
          <ProjectCard
            title="PokeApi"
            description="Interfaz para visualizar los datos de los pokemons."
            stack={["React", "D3.js", "Vite", "Tailwind"]}
            status="Prototipo"
            />
          <ProjectCard
            title="Lectura XML de tarjetas Bancarias"
            description="Interfaz para analizar el gasto de tus tarjetas y como tener un plan de acción."
            stack={["React", "Python", "Node.js", "Next.js"]}
            status="Prototipo"
            />    
        </motion.div>
      </div>
    </section>
  );
}