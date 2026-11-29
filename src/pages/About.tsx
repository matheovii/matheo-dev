import SectionHeading from "../components/ui/SectionHeading";

export default function About() {
  return (
    <section className="section content-section" id="about">
      <div className="container">
        <SectionHeading eyebrow="A little about me" title="Curiosity drives everything." />
        <p className="section-description">
          I'm interested in building useful software, understanding how complex systems work
          and exploring the world of aviation and technology.
        </p>
      </div>
    </section>
  );
}
