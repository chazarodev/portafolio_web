import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import About from "./components/About";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showcase3D from "./components/Showcase3D";
import DashboardSection from "./components/layout/DashboardSection";
import AboutCard from "./components/dashboard/AboutCard";
import SkillsCard from "./components/dashboard/SkillsCard";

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
              <Showcase3D />
              <DashboardSection>
                <AboutCard />
                <SkillsCard />
              </DashboardSection>
            </>
          }
        />

        {/* Otras páginas */}
        <Route path="/sobre-mi" element={<About />} />
        <Route path="/proyectos" element={<Projects />} />
        <Route path="/contacto" element={<Contact />} />

      </Routes>
    </BrowserRouter>
  );
}