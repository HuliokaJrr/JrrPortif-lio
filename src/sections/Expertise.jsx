
import SectionTitle from "../components/SectionTitle";

const areas = [
  {
    number: "01",
    title: "Game Development",
    tools: "ROBLOX STUDIO / LUAU / GAME DESIGN / UNITY / C#",
  },
  {
    number: "02",
    title: "Web Development",
    tools: "HTML / CSS / JAVASCRIPT / REACT",
  },
  {
    number: "03",
    title: "Backend Development",
    tools: "PYTHON / FASTAPI / API DESIGN",
  },
];

export default function Expertise() {
  return (
    <section className="section expertise" id="expertise">
      <SectionTitle
        number="02"
        title="EXPERTISE"
        description="Tecnologias e áreas que fazem parte da minha jornada."
      />

      <div className="expertise-list">
        {areas.map((area) => (
          <div className="expertise-item reveal" key={area.number}>
            <span className="expertise-number">{area.number}</span>

            <div className="expertise-main">
              <h3>{area.title}</h3>
              <span className="expertise-tools">{area.tools}</span>
            </div>

            <span className="expertise-arrow">↗</span>
          </div>
        ))}
      </div>
    </section>
  );
}
