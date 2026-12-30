
import { FolderGit2, Code2 } from "lucide-react";

function Projects() {
  const projects = [
    {
      title: "Vehicle Configuration",
      description:
        "Developed a web-based Vehicle Configuration System designed for a leasing company to manage vehicle configurations and customer orders. The system allows rental companies to select vehicles, customize them by choosing different components, and place orders.",
      technologies: ["Java", "Spring Boot", "React.js", "MySQL"],
    },
    {
      title: "Developer Portfolio Website",
      description:
        "Responsive personal portfolio built with React and Vite to showcase skills, education, and full-stack projects with smooth section navigation.",
      technologies: ["React.js", "HTML5", "CSS3", "Vite"],
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <p>WHAT I'VE BUILT</p>
        <h2>Featured Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-card-top">
              <FolderGit2 size={30} className="project-icon" />
              <div className="project-links">
                <Code2 size={22} />
              </div>
            </div>

            <h3 className="project-title">{project.title}</h3>

            <p className="project-desc">
              {project.description}
            </p>

            <div className="project-tech">
              {project.technologies.map((tech, i) => (
                <span className="tech-tag" key={i}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
