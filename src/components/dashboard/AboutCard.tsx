import DashboardCard from "../ui/DashboardCard";

export default function AboutCard() {
  return (
    <DashboardCard title="Sobre mí" className="lg:col-span-2">

      <p className="text-light-shades leading-relaxed mb-4">
        Soy <span className="text-brand font-semibold">Alberto</span>, 
        desarrollador web enfocado en crear interfaces modernas, limpias 
        y con un toque técnico. Me apasiona construir experiencias que 
        mezclen diseño minimalista con efectos visuales avanzados.
      </p>

      <p className="text-light-shades leading-relaxed">
        Trabajo principalmente con{" "}
        <span className="text-brand">React</span>,{" "}
        <span className="text-brand">Node.js</span>,{" "}
        <span className="text-brand">Python</span>,{" "}
        <span className="text-brand">Linux</span>,{" "}
        <span className="text-brand">TypeScript</span> y{" "}
        <span className="text-brand">Tailwind</span>.  
        También disfruto experimentar con tecnologías como{" "}
        <span className="text-brand">Three.js</span> para crear 
        experiencias 3D interactivas.
      </p>

    </DashboardCard>
  );
}