
import SectionTitle from "../components/SectionTitle";

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <SectionTitle
        number="05"
        title="GET IN TOUCH"
        description="Vamos conversar sobre ideias e projetos."
      />

      <div className="contact-content reveal">
        <p>HAVE A PROJECT IN MIND?</p>

        <h2>
          LET'S CREATE
          <br />
          <span className="red-text">SOMETHING.</span>
        </h2>

        <a className="contact-email" href="mailto:ivan.lopes.dsjr.programeer@gmail.com">
          ivan.lopes.dsjr.programeer@gmail.com ↗
        </a>

        <div className="social-links">
          <a href="https://github.com/HuliokaJrr/" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>
      </div>
    </section>
  );
}
