
export default function Hero() {
  return (
    <section className=" relative max-w-5xl mx-auto px-4 py-20 text-[#c9d1d9] font-mono">

        {/* Scanlines overlay */}
        <div className="
            pointer-events-none absolute inset-0
            bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)]
            bg-size-[100%_3px]
            opacity-20
        "
        ></div>

        {/* Static noise overlay */}
        <div
        className="
            pointer-events-none absolute inset-0 opacity-[0.07]
            bg-[radial-gradient(circle,rgba(255,255,255,0.15)_1px,transparent_1px)]
            bg-size-[3px_3px]
            animate-[noiseMove_8s_linear_infinite]
        "
        ></div>


        {/* Terminal de window */}
        <div className="relative bg-[#161b22] border border-[#30363d] rounded-lg shadow-lg overflow-hidden">
            {/* Terminal de window */}
            <div className="flex items-center gap-2 px-4 py-2 bg-[#0d1117] border-b border-[#30363d]">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span className="ml-4 text-sm text-[#8b949e]">alberto@portfolio:~</span>
            </div>

            {/* Terminal content */}
            <div className="px-6 py-8 text-lg leading-relaxed">

                <p className="text-[#58a6ff]">
                    $ Hola, soy <span className="text-[#3fb950]">Alberto</span>
                </p>

                <p className="mt-2">
                    $ Desarrollador Web especializado en {" "}
                    <span className="text-[#58a6ff]">React</span> y{" "}
                    <span className="text-[#58a6ff]">TypeScript</span>
                </p>

                <p className="mt-2 flex items-center">
                    $ Construyendo interfaces modernas
                    <span className="ml-2 w-2 h-5 bg-[#58a6ff] animate-pulse"></span>
                </p>

            {/* CTA */}
            <div className="mt-6">
                <a href="#proyectos" className="
                    inline-block px-6 py-2 border border-[#58a6ff] text-[#58a6ff] rounded
                    hover:bg-[#58a6ff] hover:text-[#0d1117] transition-all duration-300
                    drop-shadow-[0_0_6px_#58a6ff]
                ">
                    Ver proyectos
                </a>
            </div>

            </div>
        </div>
    </section>
  )
}
