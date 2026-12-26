export default function SectionHead({ title, sub }) {
  return (
    <div className="head">
      <h2 className="head__title">{title}</h2>
      {sub && <p className="head__sub">{sub}</p>}
    </div>
  );
}
