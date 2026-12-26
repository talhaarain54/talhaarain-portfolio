import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { TECH } from "../data/techIcons.jsx";
import Links from "./Links.jsx";
import TechChips from "./TechChips.jsx";

export default function ProjectCard({ project, onOpen }) {
  const Main = TECH[project.tech[0]].Icon;
  const [failed, setFailed] = useState(false);
  const hasImage = project.image && !failed;
  return (
    <article className="flip">
      <div className="flip__inner">
        <div className="face face--front">
          <div className={`cover cover--${project.kind} ${hasImage ? "cover--img" : ""}`}>
            {hasImage ? (
              <img
                className="cover__img"
                src={project.image}
                alt={`${project.name} screenshot`}
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
              />
            ) : (
              <Main className="cover__icon" aria-hidden="true" />
            )}
            <span className="cover__badge">{project.badge}</span>
          </div>
          <div className="face__body">
            <span className="face__date">{project.date}</span>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <div className="face__foot">
              <TechChips keys={project.tech.slice(0, 3)} />
              <div className="face__actions">
                <button className="btn btn--sm" onClick={() => onOpen(project)}>
                  Details <FiArrowUpRight />
                </button>
                <Links project={project} compact />
              </div>
            </div>
          </div>
        </div>

        <div className="face face--back">
          <h3>{project.name}</h3>
          <ul className="face__list">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <TechChips keys={project.tech} />
          <div className="face__actions">
            <Links project={project} />
            <button className="btn btn--sm" onClick={() => onOpen(project)}>
              Full details
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
