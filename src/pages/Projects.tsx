import SectionHeading from "../components/ui/SectionHeading";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="section content-section content-section--alt" id="projects">
      <div className="container">
        <SectionHeading eyebrow="Selected work" title="Projects." description="A selection of things I've been building." />
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-card-visual"><span>MN / PROJECT</span></div>
              <div className="project-card-body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
