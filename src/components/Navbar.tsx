import { useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { Link, useLocation } from "react-router-dom";

const activeClass = `
  text-brand
  after:w-full
  drop-shadow-[0_0_6px_var(--color-brand)]
`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  return (
    <nav className="
    space-mono-regular
    fixed top-4 left-1/2 -translate-x-1/2
    w-[92%] md:w-[85%] lg:w-[75%]
    z-50
    backdrop-blur-xl bg-dark-shades/40
    border border-dark-accent/40
    shadow-[0_8px_30px_rgba(0,0,0,0.35)]
    rounded-xl
    px-6 py-3
    supports-backdrop-filter:backdrop-blur-xl
    text-brand
    ">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-lg font-bold text-brand">
          {"<alberto.dev />"}
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-6 text-sm">
          {[
            { to: "/", label: "Home" },
            { to: "/sobre-mi", label: "Sobre mí" },
            { to: "/proyectos", label: "Proyectos" },
            { to: "/contacto", label: "Contacto" },
          ].map((item) => {
            const isActive = location.pathname === item.to;

            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`
                    relative
                    after:content-[''] after:absolute after:left-0 after:-bottom-1
                    after:w-0 after:h-0.5 after:bg-brand
                    after:transition-all after:duration-300
                    ${isActive ? activeClass : "hover:after:w-full"}
                  `}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className={`
            relative w-12 h-6 flex items-center rounded-full transition-colors duration-300
            ${theme === "dark" ? "bg-brand" : "bg-light-accent"}
          `}
        >
          <span
            className={`
              absolute w-5 h-5 bg-light-shades rounded-full shadow-md transform transition-transform duration-300
              ${theme === "dark" ? "translate-x-6" : "translate-x-1"}
            `}
          />
        </button>

        {/* Mobile button */}
        <button
          className="md:hidden text-light-shades text-2xl transition-colors duration-200 hover:text-brand"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-dark-shades/70 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Slide-in menu */}
      <div
        className={`
          fixed top-0 left-0 h-full w-64 bg-dark-shades border-r border-dark-accent
          transform transition-transform duration-300 md:hidden z-50
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex justify-between items-center px-4 py-4 border-b border-dark-accent">
          <span className="text-brand font-bold text-lg">{"<menu />"}</span>
          <button className="text-2xl" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>

        <ul className="flex flex-col gap-6 px-6 py-6 text-sm">
          {[
            { to: "/", label: "Home" },
            { to: "/sobre-mi", label: "Sobre mí" },
            { to: "/proyectos", label: "Proyectos" },
            { to: "/contacto", label: "Contacto" },
          ].map((item) => {
            const isActive = location.pathname === item.to;

            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`
                    relative block w-fit
                    after:content-[''] after:absolute after:left-0 after:-bottom-1
                    after:w-0 after:h-0.5 after:bg-brand
                    after:transition-all after:duration-300
                    ${isActive ? activeClass : ""}
                  `}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}