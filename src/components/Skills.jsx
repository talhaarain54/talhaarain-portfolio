import { SKILL_GROUPS } from "../data/content.js";
import { TECH } from "../data/techIcons.jsx";
import SectionHead from "./SectionHead.jsx";

export default function Skills() {
  return (
    <section className="sec sec--alt" id="skills">
      <div className="wrap">
        <SectionHead
          title="Skills and tools"
          sub="The stack I use to take an idea from database to deployed interface."
        />
        <div className="skills">
          {SKILL_GROUPS.map((g) => (
            <div className="skills__group" key={g.title}>
              <h3 className="skills__title">{g.title}</h3>
              <ul className="skills__grid">
                {g.items.map((k) => {
                  const { Icon, label, color } = TECH[k];
                  return (
                    <li className="skill" key={k} style={{ "--c": color }}>
                      <Icon className="skill__icon" aria-hidden="true" />
                      <span>{label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
