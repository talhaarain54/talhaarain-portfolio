import { JOURNEY } from "../data/content.js";
import SectionHead from "./SectionHead.jsx";

export default function Journey() {
  return (
    <section className="sec sec--alt" id="journey">
      <div className="wrap">
        <SectionHead title="My journey" sub="From first semester to a final-year project, one build at a time." />
        <ol className="tl">
          {JOURNEY.map((j) => (
            <li className="tl__item" key={j.date + j.title}>
              <span className="tl__dot" aria-hidden="true" />
              <div className="tl__card">
                <time>{j.date}</time>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
