import { motion } from "framer-motion";

export default function DashboardCard({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className={`
        bg-dark-accent border border-brand/30 rounded-xl p-6
        shadow-[0_0_20px_rgba(88,166,255,0.05)]
        hover:border-brand hover:shadow-[0_0_25px_rgba(88,166,255,0.15)]
        transition-all duration-300
        ${className}
      `}
    >
      <h3 className="text-light-shades text-xl font-semibold mb-4">
        <span className="text-brand">#</span> {title}
      </h3>

      {children}
    </motion.div>
  );
}
