
export default function SectionTitle({ number, title, description }) {
  return (
    <div className="section-title">
      <span className="section-index">{number}</span>

      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
