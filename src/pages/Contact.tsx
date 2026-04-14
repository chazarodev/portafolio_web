import { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;

    emailjs
      .sendForm(
        "service_xxxxxx",   // ← tu Service ID
        "template_xxxxxx",  // ← tu Template ID
        form,
        "public_xxxxxx"     // ← tu Public Key
      )
      .then(() => {
        setSent(true);
        setLoading(false);
        form.reset();
      })
      .catch(() => {
        setLoading(false);
        alert("Hubo un error al enviar el mensaje");
      });
  };

  return (
    <section className="pt-28 w-full bg-dark-shades py-24 px-6 md:px-12 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-brand text-3xl font-bold mb-6">Contacto</h2>

        {sent && (
          <p className="text-green-400 mb-6">
            ¡Mensaje enviado correctamente!
          </p>
        )}

        <form onSubmit={sendEmail} className="space-y-6">
          <div>
            <label className="text-light-shades mb-2 block">Nombre</label>
            <input
              type="text"
              name="from_name"
              required
              className="w-full bg-dark-accent border border-dark-shades text-light-shades px-4 py-3 rounded focus:border-brand"
            />
          </div>

          <div>
            <label className="text-light-shades mb-2 block">Correo</label>
            <input
              type="email"
              name="from_email"
              required
              className="w-full bg-dark-accent border border-dark-shades text-light-shades px-4 py-3 rounded focus:border-brand"
            />
          </div>

          <div>
            <label className="text-light-shades mb-2 block">Mensaje</label>
            <textarea
              name="message"
              rows={6}
              required
              className="w-full bg-dark-accent border border-dark-shades text-light-shades px-4 py-3 rounded focus:border-brand"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="
              bg-brand text-dark-shades font-semibold px-6 py-3 rounded
              hover:bg-brand/80 transition
            "
          >
            {loading ? "Enviando..." : "Enviar mensaje"}
          </button>
        </form>
      </div>
    </section>
  );
}