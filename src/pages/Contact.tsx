import { motion } from "framer-motion";
import SectionTitle from "../components/ui/SectionTitle";

export default function Contact() {
  return (
    <section className="w-full bg-dark-shades py-24 px-6 md:px-12 min-h-screen">
      <div className="max-w-3xl mx-auto">

        {/* Título */}
        <SectionTitle>Contacto</SectionTitle>

        {/* Descripción */}
        <p className="text-light-accent mb-12 text-lg">
          Si deseas colaborar, tienes alguna idea o simplemente quieres saludar,
          puedes enviarme un mensaje usando este formulario.
        </p>

        {/* Formulario */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Formulario enviado (aún no conectado a backend)");
          }}
        >
          {/* Nombre */}
          <div className="flex flex-col">
            <label className="text-light-shades mb-2">Nombre</label>
            <input
              type="text"
              required
              className="
                bg-dark-accent border border-dark-shades 
                text-light-shades px-4 py-3 rounded 
                focus:outline-none focus:border-brand
              "
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="text-light-shades mb-2">Correo electrónico</label>
            <input
              type="email"
              required
              className="
                bg-dark-accent border border-dark-shades 
                text-light-shades px-4 py-3 rounded 
                focus:outline-none focus:border-brand
              "
            />
          </div>

          {/* Mensaje */}
          <div className="flex flex-col">
            <label className="text-light-shades mb-2">Mensaje</label>
            <textarea
              rows={6}
              required
              className="
                bg-dark-accent border border-dark-shades 
                text-light-shades px-4 py-3 rounded 
                focus:outline-none focus:border-brand
              "
            ></textarea>
          </div>

          {/* Botón */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="
              bg-brand text-dark-shades font-semibold 
              px-6 py-3 rounded shadow-md 
              hover:shadow-brand/40 transition-shadow
            "
          >
            Enviar mensaje
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}