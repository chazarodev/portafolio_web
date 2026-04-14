import { motion } from "framer-motion";


export default function DashboardSection({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="w-full bg-dark-shades py-24 px-6">

      <motion.div
        className="
          w-full max-w-400 mx-auto
        grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 
        gap-10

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
        {children}
      </motion.div>
    </section>
  );
}