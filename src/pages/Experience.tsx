import SectionHeading from "../components/ui/SectionHeading";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section className="section content-section content-section--alt" id="experience">
      <div className="container">
        <SectionHeading eyebrow="Where I've been" title="Experience." />
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-item" key={item.company}>
              <div><h3>{item.company}</h3><span>{item.role}</span></div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
