import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Projects from "./pages/Projects"
import Contact from "./pages/Contact"
import './App.css'
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
// import Showcase from "./components/Showcase"
import Showcase3D from "./components/Showcase3D"
import About from "./components/About"
import DashboardSection from "./components/layout/DashboardSection";
import AboutCard from "./components/dashboard/AboutCard";
import SkillsCard from "./components/dashboard/SkillsCard";


function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Hero />
      <Showcase3D />
      <DashboardSection>
        <AboutCard />
        <SkillsCard />
      </DashboardSection>
     <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre-mi" element={<About />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/contacto" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
