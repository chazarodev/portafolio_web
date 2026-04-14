import AboutCard from "../components/dashboard/AboutCard";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="pt-28 relative w-full bg-dark-accent py-24 px-4 overflow-hidden">
      {/* Gradiente superior para transición desde Showcase */}
      <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-dark-shades/0 to-dark-accent/60 pointer-events-none" />
      {/* Contenedor principal */}
      <motion.div
        className="
        w-full max-w-400 mx-auto
          grid grid-cols-1 md:grid-cols-2 gap-16 items-center
          "
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15, delayChildren: 0.1 },
          },
        }}
        >
        {/* Imagen retro */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src="/images/Retrato_Negro.png"
            alt="Alberto retrato retro"
            className="
              w-72 h-auto rounded-lg border-2 border-brand
              shadow-[0_0_25px_rgba(88,166,255,0.25)]
            "
          />
        </motion.div>

        {/* Texto y contenido */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >  
        <AboutCard />
        </motion.div>
      </motion.div>

      {/* Gradiente inferior para transición hacia Skills */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-dark-accent/0 to-dark-shades/60 pointer-events-none" />
    </section>
  );
}