export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>
            © {new Date().getFullYear()}{' '}
            <span className="gradient-text" style={{ fontWeight: 600 }}>
              Sharumathi
            </span>
            . Built with curiosity, chai, & code.
          </p>
          <div className="footer-links">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
