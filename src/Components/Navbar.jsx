import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

function Navbar() {
  return (
    <nav className = "navbar">
      <div className = "nav-container">

        {/* Logo  */}
        <a href="#home" className="logo">
          Pratik<span>.</span>
        </a>

        {/* Navigation Links */}
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Social Icons */}
        <div className="nav-socials">
          <a 
            href="https://github.com/Pratik-Ollela"
            target = "_blank"
            rel = "noreferreer"
            aria-label = "GitHub"
           >
            <FaGithub size = {19}/>
          </a> 

          <a href="https://www.linkedin.com/in/pratik-ollela-056b54389/"
            target="_blank"
            rel="nonreferrer"
            aria-label="LinkedIn">
              <FaLinkedin size={19}/>
            </a>

          <a href="#Contact" aria-label="Contact">
            <Mail size={19}/>
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;



