
import { Mail, Copy, Code2, ExternalLink } from "lucide-react";

function Contact() {
  const email = "pratikollela@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    alert("Email copied successfully!");
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-heading">
        <p>GET IN TOUCH</p>
        <h2>Contact Me</h2>
      </div>

      <div className="contact-container">
        <div className="contact-info">

          <div className="contact-card">
            <Mail size={22} className="contact-icon" />

            <div className="contact-card-text">
              <span>Email</span>
              <p>{email}</p>
            </div>

            <button className="copy-btn" onClick={copyEmail}>
              <Copy size={15} />
              Copy Email
            </button>
          </div>

          <div className="contact-socials">
            <a
              href="https://github.com/Pratik-Ollela"
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <Code2 size={18} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/pratik-ollela-056b54389/"
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <ExternalLink size={18} />
              LinkedIn
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
