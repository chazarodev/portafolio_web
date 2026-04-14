import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import SectionTitle from "./components/ui/SectionTitle";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DashboardSection from "./components/layout/DashboardSection";
import AboutCard from "./components/dashboard/AboutCard";
import SkillsCard from "./components/dashboard/SkillsCard";
import ProjectCard from "./components/dashboard/ProjectCard";
import Footer from "./components/Footer";
import ShowcaseImage from "./components/ShowcaseImage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        {/* Página principal */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <div className="absolute inset-0 pointer-events-none bg-linear-to-b from-transparent to-dark-accent/40" />
              <ShowcaseImage />
              <div className="h-1 w-full bg-linear-to-r from-transparent via-brand/40 to-transparent" />
              <DashboardSection>
                <AboutCard />
                <SkillsCard />
              </DashboardSection>
              <DashboardSection>
              <div className="h-1 w-full bg-linear-to-r from-transparent via-brand/40 to-transparent" />
              <SectionTitle>Proyectos</SectionTitle>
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
              </DashboardSection>
            </>
          }
        />

        {/* Otras páginas */}
        <Route path="/sobre-mi" element={<About />} />
        <Route path="/proyectos" element={<Projects />} />
        <Route path="/contacto" element={<Contact />} />

      </Routes>
      <Footer />
    </BrowserRouter>
  );
}