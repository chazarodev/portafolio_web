export default function Hero() {
  return (
    <section className="relative max-w-5xl mx-auto px-4 py-20 text-light-shades font-mono">

      {/* Contenedor de efectos CRT */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden rounded-[30px] scale-[0.98]">

        {/* Scanlines */}
        <div
          className="absolute inset-0 opacity-[0.03] bg-size-[100%_4px]"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-light-shades) 1px, transparent 1px)",
          }}
        />

        {/* Static noise */}
        <div
          className="absolute -inset-[5%] w-[110%] h-[110%] pointer-events-none z-20 opacity-[0.05] animate-noise bg-size-[4px_4px]"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--color-light-shades) 1px, transparent 1px)",
          }}
        />

        {/* Glow azul */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-brand)_0%,transparent_70%)] opacity-10" />
      </div>

      {/* CRT curvature wrapper */}
      <div className="relative overflow-hidden rounded-[30px] transform perspective-[1000px] scale-[0.98] shadow-[0_0_40px_var(--color-brand)]">

        {/* Terminal window */}
        <div className="relative bg-dark-shades border border-dark-accent rounded-lg shadow-lg overflow-hidden">

          {/* Terminal top bar */}
          <div className="flex items-center gap-2 px-4 py-2 bg-dark-shades border-b border-dark-accent">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span className="ml-4 text-sm text-brand">alberto@portfolio:~</span>
          </div>

          {/* Terminal content */}
          <div className="px-6 py-8 text-lg leading-relaxed">

            <p className="text-brand">
              $ Hola, soy{" "}
              <span className="text-light-accent font-semibold">Alberto</span>
            </p>

            <p className="mt-2">
              $ Desarrollador Web especializado en{" "}
              <span className="text-brand">React</span> y{" "}
              <span className="text-brand">TypeScript</span>
            </p>

            <p className="mt-2 flex items-center">
              $ Construyendo interfaces modernas
              <span className="ml-2 w-2 h-5 bg-brand animate-pulse"></span>
            </p>

            {/* CTA */}
            <div className="mt-6">
              <a
                href="proyectos"
                className="
                  inline-block px-6 py-2 border border-brand text-brand rounded
                  hover:bg-brand hover:text-dark-shades transition-all duration-300
                  drop-shadow-[0_0_6px_var(--color-brand)]
                "
              >
                Ver proyectos
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}