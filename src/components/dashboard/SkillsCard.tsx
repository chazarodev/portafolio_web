import DashboardCard from "../ui/DashboardCard";

export default function SkillsCard() {
  const skills = [
    "React",
    "Node.js",
    "Python",
    "Linux",
    "TypeScript",
    "Tailwind",
    "Vite",
    "React Three Fiber",
    "Node.js",
    "Git",
  ];

  return (
    <DashboardCard title="Skills">
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="
              px-3 py-1 rounded-full text-sm
              bg-dark-shades text-light-shades
              border border-brand/30
              hover:border-brand hover:text-brand
              transition-all duration-200
            "
          >
            {skill}
          </span>
        ))}
      </div>
    </DashboardCard>
  );
}