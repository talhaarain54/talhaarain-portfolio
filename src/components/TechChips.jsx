import { TECH } from "../data/techIcons.jsx";

export default function TechChips({ keys }) {
  return (
    <ul className="chips">
      {keys.map((k) => {
        const { Icon, label, color } = TECH[k];
        return (
          <li className="chip" key={k} style={{ "--c": color }}>
            <Icon aria-hidden="true" /> {label}
          </li>
        );
      })}
    </ul>
  );
}
