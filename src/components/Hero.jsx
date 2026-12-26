import { FiArrowRight, FiDownload, FiGithub } from "react-icons/fi";
import { PROFILE } from "../data/content.js";
import { TECH } from "../data/techIcons.jsx";
import ProfileImage from "./ProfileImage.jsx";

const FLOATERS = [
  { key: "react", cls: "float--a" },
  { key: "node", cls: "float--b" },
  { key: "mongodb", cls: "float--c" },
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <span className="pill">
            <i className="pill__dot" /> Open to full-time roles
          </span>
          <h1 className="hero__title">{PROFILE.name}</h1>
          <p className="hero__role">{PROFILE.role}</p>
          <p className="hero__lead">{PROFILE.tagline}</p>

          <div className="hero__cta">
            <a className="btn btn--primary" href="#projects">
              View projects <FiArrowRight />
            </a>
            <a className="btn" href={PROFILE.cv} download>
              <FiDownload /> Download CV
            </a>
            <a className="btn btn--ghost" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              <FiGithub /> GitHub
            </a>
          </div>
        </div>

        <div className="photo">
          <div className="photo__glow" aria-hidden="true" />
          <div className="photo__frame">
            <ProfileImage />
          </div>

          {FLOATERS.map(({ key, cls }) => {
            const { Icon, color, label } = TECH[key];
            return (
              <span key={key} className={`float ${cls}`} style={{ "--c": color }} title={label}>
                <Icon aria-hidden="true" />
              </span>
            );
          })}

          <div className="badge">
            <strong>98.7th</strong>
            <span>percentile, NSCT 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
