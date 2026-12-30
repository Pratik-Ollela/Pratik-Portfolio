
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench
} from "lucide-react";

function Skills() {
  const skillGroups = [
    {
      title: "Programming Languages",
      icon: <Code2 size={28} />,
      skills: ["Java", "JavaScript", "C# (.NET)"]
    },
    {
      title: "Frontend Development",
      icon: <Monitor size={28} />,
      skills: ["HTML5", "CSS3", "React.js"]
    },
    {
      title: "Backend Development",
      icon: <Server size={28} />,
      skills: ["Spring Boot", "Spring Data JPA", "Hibernate", "Entity Framework Core"]
    },
    {
      title: "Database",
      icon: <Database size={28} />,
      skills: ["MySQL", "SQL"]
    },
    {
      title: "Tools & Technologies",
      icon: <Wrench size={28} />,
      skills: ["Git", "GitHub", "Postman", "VS Code", "Maven"]
    }
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <div className="section-heading">
          <p>WHAT I KNOW</p>
          <h2>Technical <span>Skills</span></h2>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <div className="skill-card" key={index}>

              <div className="skill-icon">
                {group.icon}
              </div>

              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
