export default function AchievementsSection() {
  const achievements = [
    {
      icon: '→',
      title: 'Top 25 National Finalist',
      desc: 'Still pinch myself about this one — out of 1000+ teams across India, we made it to the Top 25 at a national hackathon in Delhi. The sleepless nights were 100% worth it.',
    },
    {
      icon: '→',
      title: 'NLP Research at Nexyuga',
      desc: 'Three months of diving deep into how machines understand text. I walked in knowing the basics and walked out debugging transformer attention heads — what a ride.',
    },
    {
      icon: '→',
      title: 'Software Dev at Mecandria',
      desc: 'Writing code that real people actually use every day — there\'s nothing quite like deploying a feature and seeing it live. Learning so much about building software that scales.',
    },
    {
      icon: '→',
      title: 'Forever a Learner',
      desc: 'Still very much a student — and I love that. Every new paper I read or model I train reminds me how much more there is to explore. That curiosity is my superpower.',
    },
  ]

  return (
    <section className="section achievements" id="achievements">
      <div className="container">
        <div className="achievements-content fade-in-left">
          <h2 className="section-title">
            Moments I'm <span className="gradient-text">proud of</span>
          </h2>
          <p className="section-subtitle">
            The milestones that remind me why I chose this path.
          </p>
          <div className="achievement-list">
            {achievements.map((a, i) => (
              <div
                className="achievement-card"
                key={a.title}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="achievement-badge">{a.icon}</div>
                <div>
                  <h4>{a.title}</h4>
                  <p>{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="achievements-image fade-in-right">
          <div className="hero-image-wrapper">
            <img
              src="/images/Achievement.png"
              alt="Sharumathi Ponnusamy at an innovation hall as a national finalist"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
