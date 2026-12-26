import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import Links from "./Links.jsx";
import TechChips from "./TechChips.jsx";

export default function ProjectModal({ project, onClose }) {
  const dialog = useRef(null);
  const closeBtn = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const previous = document.activeElement;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      // keep keyboard focus inside the dialog
      const f = dialog.current.querySelectorAll("a[href], button");
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={dialog}>
        <button ref={closeBtn} className="icon-btn modal__close" onClick={onClose} aria-label="Close details">
          <FiX />
        </button>

        {project.image && !imgFailed && (
          <img
            className="modal__shot"
            src={project.image}
            alt={`${project.name} screenshot`}
            onError={() => setImgFailed(true)}
          />
        )}

        <div className="modal__head">
          <span className="face__date">{project.date} · {project.badge}</span>
          <h3 id="modal-title">{project.name}</h3>
          <p className="modal__sum">{project.summary}</p>
          <div className="modal__links"><Links project={project} /></div>
        </div>

        <p className="modal__role"><strong>My role.</strong> {project.role}</p>

        {project.metrics && (
          <ul className="metrics">
            {project.metrics.map((m) => (
              <li key={m.label}><strong>{m.value}</strong><span>{m.label}</span></li>
            ))}
          </ul>
        )}

        {project.sections.map((s) => (
          <section className="modal__sec" key={s.title}>
            <h4>{s.title}</h4>
            <ul className="modal__list">
              {s.items.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </section>
        ))}

        <section className="modal__sec">
          <h4>Tech stack</h4>
          <TechChips keys={project.tech} />
        </section>
      </div>
    </div>
  );
}
