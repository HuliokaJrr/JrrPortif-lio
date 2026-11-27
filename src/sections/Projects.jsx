
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    number: "01",
    title: "Until You Let It Go",
    category: "GAME DEVELOPMENT",
    description:
      "Um projeto de survival horror psicológico desenvolvido para explorar narrativa, atmosfera e mecânicas de gameplay.",
    tags: ["UNITY", "C#", "GAME DESIGN"],
    status: "IN DEVELOPMENT",
    symbol: "U",
    visualLabel: "SURVIVAL HORROR",
    art: "art-game",
    link: "#contact",
  },
  {
    number: "02",
    title: "Capital-X",
    category: "FULL STACK DEVELOPMENT",
    description:
      "Uma plataforma de gestão financeira com foco em visualização de dados e organização empresarial.",
    tags: ["PYTHON", "FASTAPI", "JAVASCRIPT"],
    status: "EXPERIMENTAL",
    symbol: "X",
    visualLabel: "FINANCIAL SYSTEM",
    art: "art-finance",
    link: "#contact",
  },
  {
    number: "03",
    title: "Game Archive",
    category: "WEB DEVELOPMENT",
    description:
      "Uma proposta de catálogo digital para explorar, organizar e descobrir jogos.",
    tags: ["REACT", "CSS", "JAVASCRIPT"],
    status: "PLANNED",
    symbol: "G",
    visualLabel: "DIGITAL ARCHIVE",
    art: "art-archive",
    link: "#contact",
  },
];

export default function Projects() {
  return (
    <section className="section projects" id="work">
      <SectionTitle
        number="01"
        title="SELECTED WORK"
        description="Uma seleção de projetos e experimentos."
      />

      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>
    </section>
  );
}
