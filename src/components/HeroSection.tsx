export default function HeroSection() {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-tag">
            <span className="pulse"></span>
            Open to Opportunities
          </div>
          <h1>
            Hi, I'm <span className="gradient-text">Sharumathi</span>
          </h1>
          <p className="hero-description">
            I love teaching machines to understand language, building things on the cloud,
            and turning wild hackathon ideas into real projects. A curious engineer who
            believes AI should feel human — not the other way around.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn-primary">
              View My Work →
            </a>
            <a href="#contact" className="btn-outline">
              Get In Touch
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">5+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">2</div>
              <div className="stat-label">Internships</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">Top 25</div>
              <div className="stat-label">National Finalist</div>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-wrapper">
            <img
              src="/images/Hero.png"
              alt="Sharumathi at her futuristic AI workspace"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
