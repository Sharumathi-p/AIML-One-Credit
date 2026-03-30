export default function AboutSection() {
  const skills = [
    {
      icon: '🧠',
      title: 'AI & Machine Learning',
      desc: 'Deep Learning, Neural Networks, Model Training & Evaluation',
    },
    {
      icon: '💬',
      title: 'NLP & Text Processing',
      desc: 'Text Extraction, Sentiment Analysis, Voice Cloning, Chatbots',
    },
    {
      icon: '☁️',
      title: 'Cloud Engineering',
      desc: 'Amazon EC2, Cloud Architecture, Scalable Deployments',
    },
    {
      icon: '🐍',
      title: 'Development',
      desc: 'Python, TensorFlow, PyTorch, FastAPI, React, TypeScript',
    },
  ]

  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about-image-card fade-in-left">
          <img src="/images/About.png" alt="Sharumathi Ponnusamy — AI Student Portrait" />
          <div className="about-image-overlay">
            <div className="tech-tags">
              <span className="tech-tag">Python</span>
              <span className="tech-tag">NLP</span>
              <span className="tech-tag">Cloud</span>
              <span className="tech-tag">Deep Learning</span>
              <span className="tech-tag">TensorFlow</span>
              <span className="tech-tag">EC2</span>
            </div>
          </div>
        </div>
        <div className="about-content fade-in-right">
          <h2 className="section-title">
            A little about <span className="gradient-text">me</span>
          </h2>
          <p className="about-text">
            I'm Sharumathi — a <strong>CSE student</strong> who fell in love with
            AI the moment I made a chatbot actually understand sarcasm (well, almost).
            Since then, I've been exploring everything from <strong>NLP pipelines</strong>{' '}
            and <strong>voice cloning</strong> to deploying models on{' '}
            <strong>AWS</strong>. I genuinely enjoy the messy, creative process of
            turning a half-baked idea into something that works.
          </p>
          <p className="about-text">
            Right now I'm building software at <strong>Mecandria Pvt Ltd</strong>,
            and before that I spent 3 wonderful months at <strong>Nexyuga Innovations</strong>{' '}
            geeking out over NLP research. One of my proudest moments? Making it to the{' '}
            <strong>Top 25 at a National Hackathon</strong> in Delhi — I still keep
            the badge on my desk.
          </p>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.title}>
                <div className="skill-icon">{skill.icon}</div>
                <h4>{skill.title}</h4>
                <p>{skill.desc}</p>
              </div>
            ))}
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <h4>Software Developer Intern</h4>
              <div className="timeline-company">Mecandria Pvt Ltd</div>
              <div className="timeline-period">2025 — Present</div>
            </div>
            <div className="timeline-item">
              <h4>NLP Research Intern</h4>
              <div className="timeline-company">Nexyuga Innovations</div>
              <div className="timeline-period">2024 — 3 Months</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
