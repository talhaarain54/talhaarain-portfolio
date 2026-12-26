import { useState } from "react";
import { FiAward, FiGlobe, FiTarget } from "react-icons/fi";
import { CERTIFICATES } from "../data/content.js";
import SectionHead from "./SectionHead.jsx";

const ICONS = { cert: FiAward, award: FiTarget, trophy: FiGlobe };

function Card({ c }) {
  const [failed, setFailed] = useState(false);
  const Icon = ICONS[c.kind];
  const hasImage = c.image && !failed;

  return (
    <article className="cert">
      {hasImage ? (
        <a className="cert__thumb" href={c.image} target="_blank" rel="noopener noreferrer" aria-label={`View ${c.title} certificate full size`}>
          <img src={c.image} alt={`${c.title} certificate`} loading="lazy" decoding="async" onError={() => setFailed(true)} />
        </a>
      ) : (
        <span className="cert__icon"><Icon aria-hidden="true" /></span>
      )}
      <h3>{c.title}</h3>
      <span className="cert__meta">{c.issuer} · {c.date}</span>
      <p>{c.text}</p>
      {hasImage && (
        <a className="btn btn--sm cert__view" href={c.image} target="_blank" rel="noopener noreferrer">View certificate</a>
      )}
    </article>
  );
}

export default function Certificates() {
  return (
    <section className="sec" id="certificates">
      <div className="wrap">
        <SectionHead title="Certificates and achievements" sub="Training and results that back up the projects." />
        <div className="certs">
          {CERTIFICATES.map((c) => <Card key={c.title} c={c} />)}
        </div>
      </div>
    </section>
  );
}
