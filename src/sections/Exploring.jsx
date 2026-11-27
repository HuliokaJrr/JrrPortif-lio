
import SectionTitle from "../components/SectionTitle";

const topics = [
  ["01", "Game Design", "Construção de mecânicas e experiências."],
  ["02", "Creative Coding", "Interações e experimentos visuais."],
  ["03", "Software Architecture", "Estruturação de aplicações."],
];

export default function Exploring() {
  return (
    <section className="section exploring">
      <SectionTitle
        number="04"
        title="CURRENTLY EXPLORING"
        description="Ideias, conceitos e tecnologias que estou estudando."
      />

      <div className="exploring-grid">
        {topics.map(([number, title, description]) => (
          <article className="exploring-card reveal" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <span className="exploring-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
