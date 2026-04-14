export default function Footer() {
  return (
    <footer className="w-full bg-dark-accent py-10 px-6 md:px-12 border-t border-dark-shades">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Nombre / Marca */}
        <div className="text-light-shades text-sm">
          © {new Date().getFullYear()} Alberto — Desarrollador Web
        </div>

        {/* Links */}
        <div className="flex gap-6 text-light-accent text-sm">
          <a href="/sobre-mi" className="hover:text-brand transition">Sobre mí</a>
          <a href="/proyectos" className="hover:text-brand transition">Proyectos</a>
          <a href="/contacto" className="hover:text-brand transition">Contacto</a>
        </div>

        {/* Redes */}
        <div className="flex gap-4">
          <a href="https://github.com/chazarodev" target="_blank" className="text-light-accent hover:text-brand transition">GitHub</a>
          <a href="https://www.linkedin.com/in/albertochazaroromero" target="_blank" className="text-light-accent hover:text-brand transition">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}