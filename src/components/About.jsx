import { FiBriefcase, FiBookOpen } from "react-icons/fi";
import { STATS } from "../data/content.js";
import SectionHead from "./SectionHead.jsx";

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <SectionHead
          title="About me"
          sub="Software Engineering graduate, hands-on builder."
        />
        <div className="about">
          <div className="about__text">
            <p>
              I’m a Software Engineering graduate from Mehran University of
              Engineering and Technology, Jamshoro. I like owning a feature end
              to end: designing the REST API, modelling data in MongoDB,
              PostgreSQL, or MySQL, and shaping a responsive interface people
              enjoy using.
            </p>
            <p>
              Over the past year I’ve built six full-stack MERN and
              AI-integrated applications and led a three-person team on an
              AI-powered final-year project. I’m looking for a full-time role
              where I can keep shipping real product features alongside senior
              engineers.
            </p>
            <ul className="about__list">
              <li>
                <FiBriefcase aria-hidden="true" />
                <span>
                  <strong>MERN Stack Developer, 10Pearls</strong> (Apr – May
                  2026). Built a notes app, wrote 88+ frontend and backend unit
                  tests, ran SonarQube analysis.
                </span>
              </li>
              <li>
                <FiBookOpen aria-hidden="true" />
                <span>
                  <strong>B.E. Software Engineering, MUET</strong> (Dec 2022 –
                  Dec 2026). CGPA 3.68.
                </span>
              </li>
            </ul>
          </div>

          <div className="stats">
            {STATS.map((s) => (
              <div className="stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
