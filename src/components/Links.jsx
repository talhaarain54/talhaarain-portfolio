import { FiExternalLink, FiGithub, FiPlay, FiZap } from "react-icons/fi";

/** Live demo, try-it, demo video and GitHub buttons for a project. */
export default function Links({ project, compact = false }) {
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <>
      {project.live ? (
        <a className="btn btn--primary btn--sm" href={project.live} {...ext}>
          <FiExternalLink /> Live demo
        </a>
      ) : (
        <span className="btn btn--sm btn--off" aria-disabled="true" title="This project is not deployed yet">
          <FiExternalLink /> Live demo soon
        </span>
      )}
      {!compact && project.tryUrl && (
        <a className="btn btn--sm" href={project.tryUrl} {...ext}>
          <FiZap /> Try an incident
        </a>
      )}
      {!compact && project.video && (
        <a className="btn btn--sm" href={project.video} {...ext}>
          <FiPlay /> Demo video
        </a>
      )}
      {project.github && (
        <a className="btn btn--sm" href={project.github} {...ext}>
          <FiGithub /> GitHub repo
        </a>
      )}
    </>
  );
}
