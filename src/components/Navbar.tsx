import { useState } from "react"
import { Link, } from "react-router-dom"


export default function Navbar() {

    const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-[#0d1117] border-b border-[#30363d] text-[#c9d1d9] font-mono">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">

            {/* Logo */}
            <Link to="/" className="text-lg font-bold text-[#58a6ff]">
                {"<alberto.dev />"}
            </Link>

            {/* Desktop menu */}
            <ul className="hidden md:flex gap-6 text-sm">
                <li><Link to="/" className="hover:text-[#58a6ff]">Home</Link></li>
                <li><Link to="/sobre-mi" className="hover:text-[#58a6ff]">Sobre mí</Link></li>
                <li><Link to="/proyectos" className="hover:text-[#58a6ff]">Proyectos</Link></li>
                <li><Link to="/contacto" className="hover:text-[#58a6ff]">Contacto</Link></li>
            </ul>

            {/* Mobile button */}
            <button className="md:hidden text-[#c9d1d9]" onClick={() => setOpen(!open)}>
                {open ? "✕" : "☰"}
            </button>
        </div>

        {/* Mobile Menu */}
        {open && (
            <ul className="md:hidden flex flex-col gap-4 px-6 pb-4 text-sm bg-[#0d1117] border-t border-[#30363d]">
                <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
                <li><Link to="/sobre-mi" onClick={() => setOpen(false)}>Sobre mí</Link></li>
                <li><Link to="/proyectos" onClick={() => setOpen(false)}>Proyectos</Link></li>
                <li><Link to="/contacto" onClick={() => setOpen(false)}>Contacto</Link></li>
            </ul>
        )}
    </nav>
  )
}
