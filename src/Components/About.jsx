
import { GraduationCap, Code, Lightbulb } from "lucide-react";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>I'm Pratik Ollela</h3>

            <p>
              I am a Java Full Stack Developer with an interest
              in building practical and user-friendly web
              applications.
            </p>

            <p>
              I have completed my Master of Computer Applications
              (MCA). I enjoy learning new technologies,
              improving my programming skills and solving
              real-world problems through code.
            </p>

            <p>
              Outside of technology, I enjoy playing cricket
              and travelling to new places.
            </p>
          </div>

          <div className="about-cards">

            <div className="about-card">
              <GraduationCap size={28} />
              <h3>Education</h3>
              <p>Master of Computer Applications
                (MCA) </p>
            </div>

            <div className="about-card">
              <Code size={28} />
              <h3>Development</h3>
              <p>Java Full Stack Development</p>
            </div>

            <div className="about-card">
              <Lightbulb size={28} />
              <h3>Mindset</h3>
              <p>Continuous Learning</p>
            </div>

          </div>
        </div>

      </div >
      <div className="resume-button">
      <a
        href="/Pratik_Ollela_Resume.pdf"
        download="Pratik_Ollela_Resume.pdf"
        className="resume-btn"
      >
        Download Resume
      </a>
      </div>
    </section>
  );
}

export default About;
