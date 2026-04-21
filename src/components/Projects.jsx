import { portfolioData } from '../data/portfolioData.js';

const Projects = () => {
  const { projects } = portfolioData;
  return (
    <section id="projects" className="section projects">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image" style={{backgroundImage: `url(${project.image})`}}></div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="project-tech">
                {project.technologies.map((tech, i) => <li key={i}>{tech}</li>)}
              </ul>
              <div className="project-links">
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-small">Demo</a>
                <a href={project.source} target="_blank" rel="noopener noreferrer" className="btn btn-small btn-outline">Code</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

