
import { motion, useScroll, useTransform } from "framer-motion";

export default function ShowcaseImage() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative w-full h-[55vh] md:h-[70vh] overflow-hidden">
      <img
        src="/images/background-with-technology-circuit-board.png"
        alt="Showcase"
        className="w-full h-full object-cover object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-dark-shades/20 to-dark-shades/80 pointer-events-none" />

      {/* Frase animada */}
      <motion.h2
        style={{ opacity }}
        className="
          absolute bottom-16 left-1/2 -translate-x-1/2
          text-3xl md:text-5xl font-bold text-brand
          drop-shadow-[0_0_10px_rgba(88,166,255,0.5)]
        "
      >
        Construyendo el futuro pixel a pixel
      </motion.h2>
    </section>
  );
}
