import { useState } from "react";
import emailjs from "emailjs-com";
import { Social } from "./home";
export function Contact({ fr }) {
  const [status, setStatus] = useState(0);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus(1);
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        form,
        import.meta.env.VITE_PUBLIC_KEY,
      );
      form.reset();
      setStatus(2);
    } catch {
      setStatus(3);
    }
  }
  return (
    <section id="contact">
      <div className="wrap split">
        <div>
          <h2>{fr ? "Me contacter" : "Get in touch"}</h2>
          <Social full />
        </div>
        <form
          onSubmit={submit}
          onChange={() => {
            if (status > 1) setStatus(0);
          }}
        >
          <label>
            {fr ? "Nom" : "Name"}
            <input
              name="name"
              autoComplete="name"
              required
              readOnly={status === 1}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              readOnly={status === 1}
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="4"
              required
              readOnly={status === 1}
            />
          </label>
          <button className="btn" disabled={status === 1}>
            {fr ? "Envoyer" : "Send message"}
          </button>
          <p role="status">
            {
              (fr
                ? [
                    "",
                    "Envoi…",
                    "Message envoyé.",
                    "Échec de l’envoi. Contactez-moi par email.",
                  ]
                : [
                    "",
                    "Sending…",
                    "Message sent.",
                    "Delivery failed. Please email me directly.",
                  ])[status]
            }
          </p>
        </form>
      </div>
    </section>
  );
}
