import { motion } from "framer-motion";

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
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="
        bg-dark-accent border border-dark-shades rounded-lg p-5
        text-light-shades shadow-md hover:shadow-lg transition-shadow
      "
    >
      <h3 className="text-lg font-bold text-brand mb-2">{title}</h3>

      <p className="text-light-accent text-sm mb-4">{description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {stack.map((tech) => (
          <span
            key={tech}
            className="
              px-2 py-1 text-xs rounded bg-dark-shades text-light-shades
              border border-dark-accent
            "
          >
            {tech}
          </span>
        ))}
      </div>

      <p className="text-xs text-light-accent mb-4">Estado: {status}</p>

      <div className="flex gap-3">
        {demo && (
          <a
            href={demo}
            target="_blank"
            className="text-brand text-sm hover:underline"
          >
            Demo
          </a>
        )}
        {repo && (
          <a
            href={repo}
            target="_blank"
            className="text-brand text-sm hover:underline"
          >
            Código
          </a>
        )}
      </div>
    </motion.div>
  );
}