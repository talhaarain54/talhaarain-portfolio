import { useState } from "react";
import { FiGithub, FiMail, FiMapPin } from "react-icons/fi";
import { PROFILE } from "../data/content.js";
import SectionHead from "./SectionHead.jsx";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "sent" | "error"
  const [feedback, setFeedback] = useState("");

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY, // or paste your key string directly
          name: form.name,
          email: form.email,
          subject: form.subject || `Portfolio message from ${form.name}`,
          message: form.message,
          from_name: "Portfolio Contact Form",
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setFeedback("Message sent! I’ll get back to you soon.");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setFeedback("Something went wrong. Please email me directly.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again or email me directly.");
    }
  };

  return (
    <section className="sec sec--alt" id="contact">
      <div className="wrap">
        <SectionHead
          title="Let’s build something together"
          sub="I’m open to full-time roles and happy to talk about MERN & AI projects."
        />
        <div className="contact">
          <div className="contact__info">
            <a href={`mailto:${PROFILE.email}`}>
              <FiMail aria-hidden="true" />
              <span><small>Email</small>{PROFILE.email}</span>
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              <FiGithub aria-hidden="true" />
              <span><small>GitHub</small>{PROFILE.githubHandle}</span>
            </a>
            <div>
              <FiMapPin aria-hidden="true" />
              <span><small>Based in</small>{PROFILE.location}</span>
            </div>
          </div>

          <form className="form" onSubmit={submit}>
            <label>Your name
              <input required value={form.name} onChange={set("name")} autoComplete="name" />
            </label>
            <label>Your email
              <input required type="email" value={form.email} onChange={set("email")} autoComplete="email" />
            </label>
            <label>Subject
              <input value={form.subject} onChange={set("subject")} />
            </label>
            <label>Message
              <textarea required rows="5" value={form.message} onChange={set("message")} />
            </label>
            <button className="btn btn--primary" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
            {feedback && (
              <p style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}