import { useCallback, useState } from "react";
import { PROJECTS } from "../data/projects.js";
import SectionHead from "./SectionHead.jsx";
import ProjectCard from "./ProjectCard.jsx";
import ProjectModal from "./ProjectModal.jsx";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI-powered" },
  { id: "mern", label: "MERN apps" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);
  const list = PROJECTS.filter((p) => filter === "all" || p.kind === filter);

  return (
    <section className="sec" id="projects">
      <div className="wrap">
        <SectionHead
          title="Selected projects"
          sub="Hover a card to flip it, or press Details for the full write-up."
        />
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f.id} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="projects">
          {list.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={setSelected} />
          ))}
        </div>
      </div>
      {selected && <ProjectModal project={selected} onClose={close} />}
    </section>
  );
}
