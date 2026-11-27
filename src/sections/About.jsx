
import SectionTitle from "../components/SectionTitle";

export default function About() {
  return (
    <section className="section about" id="about">
      <SectionTitle
        number="03"
        title="ABOUT ME"
        description="Um pouco sobre quem está por trás dos projetos."
      />

      <div className="about-content reveal">
        <h3 className="about-statement">
          I BUILD THINGS
          <br />
          <span className="red-text">WITH PURPOSE.</span>
        </h3>

        <div className="about-description">
          <p>
            Sou Ivan Lopes, desenvolvedor em formação, apaixonado por
            tecnologia, jogos e criação de experiências digitais.
          </p>

          <p>
            Gosto de transformar ideias em projetos reais, aprender novas
            ferramentas e experimentar diferentes possibilidades de
            desenvolvimento.
          </p>

          <a href="#contact" className="text-link">
            LET'S CONNECT ↗
          </a>
        </div>
      </div>
    </section>
  );
}
