import { motion } from "framer-motion"
import SectionTitle from "./ui/SectionTitle";

export default function About() {
  return (
    <section className="w-full bg-dark-shades py-24 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">

            {/* Título animado */}
            <motion.div
                initial={{ opacity: 0, y:20}}
                whileInView={{ opacity: 1, y: 0}}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
            >
                <SectionTitle>Sobre mí</SectionTitle>
            </motion.div>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                {/* Columna Izqierda: texto con stagger*/}
                <motion.div
                    className="text-light-shades leading-relaxed space-y-4"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once:true }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.15,
                            },
                        },
                    }}
                >
                    {[
                        `Soy Alberto, desarrollador web enfocado en crear interfaces modernas, limpias y con un toque técnico. Me apasiona construir experiencias que mezclen diseño minimalista con efectos visuales avanzados.`,
                        `Trabajo principalmente con React, TypeScript y Tailwind, y disfruto experimentar con tecnologías como Three.js para crear experiencias 3D interactivas.`,
                        `Me gusta mantener un balance entre estética y funcionalidad, buscando siempre que cada detalle aporte claridad y personalidad al proyecto.`,
                    ].map((text, i) => (
                        <motion.p
                            key={i}
                            variants={{
                                 hidden: { opacity:0, y:15},
                                 visible: { opacity:1, y:0}
                            }}
                            transition={{duration: 0.5, ease: "easeOut"}}
                        >
                            {text}
                        </motion.p>
                    ))}

                </motion.div>

                {/* Columna Izqierda: Skills animaods*/}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-xl font-semibold text-light-accent mb-4">
                        Tecnologías que uso
                    </h3>

                    <div className="flex flex-wrap gap-3">
                        {[
                            "React",
                            "TypeScript",
                            "Tailwind",
                            "Node.js",
                            "Git",
                            "Python",
                            "Linux",
                        ].map((skill, i) => (
                            <motion.span
                                key={skill}
                                className="
                                    px-4 py-1.5 rounded-full text-sm
                                    bg-dark-accent text-light-shades
                                    border border-brand/40
                                    hover:border-brand hover:text-brand
                                    transition-all duration-200
                                "
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{
                                    duration: 0.4,
                                    ease: "easeOut",
                                    delay: 0.05 * i,
                                }}
                                viewport={{ once: true }}
                            >
                                {skill}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

            </div>
        </div>
    </section>
  )
}
