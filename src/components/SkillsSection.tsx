export default function SkillsSection() {
  const categories = [
    {
      title: 'AI & Machine Learning',
      skills: ['Machine Learning', 'Deep Learning', 'Neural Networks', 'Model Training', 'TensorFlow', 'PyTorch'],
    },
    {
      title: 'Natural Language Processing',
      skills: ['Text Extraction', 'Sentiment Analysis', 'Voice Cloning', 'AI Chatbot Creation', 'Transformers', 'BERT'],
    },
    {
      title: 'Cloud & Infrastructure',
      skills: ['Amazon EC2', 'AWS', 'Cloud Architecture', 'Scalable Deployments', 'Docker', 'CI/CD'],
    },
    {
      title: 'Development',
      skills: ['Python', 'FastAPI', 'React', 'TypeScript', 'Node.js', 'Git'],
    },
  ]

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <h2 className="section-title fade-in">
          My <span className="gradient-text">skill set</span>
        </h2>
        <p className="section-subtitle fade-in">
          Technologies and domains I work with every day.
        </p>

        <div className="skills-categories">
          {categories.map((cat, i) => (
            <div
              className="skill-category fade-in"
              key={cat.title}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <h3 className="skill-category-title">{cat.title}</h3>
              <div className="skill-pills">
                {cat.skills.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
