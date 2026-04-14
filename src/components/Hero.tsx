export default function Hero() {
  return (
    <section className="relative w-full py-32 px-4 bg-dark-shades overflow-hidden">

      {/* Glow superior */}
      <div className="absolute inset-0 bg-linear-to-b from-brand/10 to-transparent pointer-events-none" />

      {/* Contenido centrado */}
      <div className="pt-28 max-w-400 mx-auto flex flex-col items-center text-center">

        {/* Terminal container */}
        <div className="
          relative w-full max-w-3xl 
          bg-dark-accent border border-dark-shades rounded-xl 
          shadow-[0_0_40px_rgba(88,166,255,0.15)]
          overflow-hidden
        ">
          {/* Top bar */}
          <div className="flex items-center gap-2 px-4 py-2 bg-dark-shades border-b border-dark-accent">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span className="ml-4 text-sm text-brand">alberto@portfolio:~</span>
          </div>

          {/* Terminal content */}
          <div className="px-6 py-10 text-lg leading-relaxed font-mono text-light-shades">
            <p className="text-brand">
              $ Hola, soy <span className="text-[#3fb950]">Alberto</span>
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

            <div className="mt-6">
              <a
                href="proyectos"
                className="
                  inline-block px-6 py-2 border border-brand text-brand rounded 
                  hover:bg-brand hover:text-dark-shades transition-all duration-300
                  drop-shadow-[0_0_6px_#58a6ff]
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