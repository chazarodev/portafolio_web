import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Projects from "./pages/Projects"
import Contact from "./pages/Contact"
import './App.css'
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
// import Showcase from "./components/Showcase"
import Showcase3D from "./components/Showcase3D"

function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Hero />
      <Showcase3D />
      <Routes>
        <Route>
          <Route path="/" element={<Home />} />
          <Route path="/sobre-mi" element={<About />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/contacto" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
