import { motion } from "framer-motion";


export default function DashboardSection({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="w-full bg-dark-shades py-24 px-6 md:px-12">

      <motion.div
        className="
          max-w-6xl mx-auto 
          grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 
          gap-8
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