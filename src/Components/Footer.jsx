
function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <a href="#home" className="footer-logo">
          Pratik<span>.</span>
        </a>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

      </div>

      <p className="footer-copy">
        Pratik Ollela · {new Date().getFullYear()}
      </p>

    </footer>
  );
}

export default Footer;
