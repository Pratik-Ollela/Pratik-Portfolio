import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ArrowRight, Download } from "lucide-react";

function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <p className="hero-greeting">
                    Hello, I'm
                </p>

                <h1>
                    Pratik <span>Ollela</span>
                </h1>

                <h2>
                    Java Full Stack Developer
                </h2>

                <p className="hero-description">
                    I am a passionate developer interested in building practical web applications using Java, Spring Boot, React and MySQL. I enjoy leaning new technologies and solving real-world problems through code.
                </p>
                <div className="hero-buttons">
                    <a href="projects" className="btn btn-primary">
                        View My Work <ArrowRight size={18} />
                    </a>

                    <a href="contact" className="btn btn-outline">
                        Contact Me
                    </a>
                </div>

                <div className="hero-socials">
                    <a
                        href="https://github.com/Pratik-Ollela"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <FaGithub size={23} />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/pratik-ollela-056b54389/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <FaLinkedin size={23} />
                    </a>
                </div>
            </div>
            <div className="hero-image">
                <div className="image-border">
                    <div className="profile-placeholder">
                        PO
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;