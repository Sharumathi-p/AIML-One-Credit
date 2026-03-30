export default function ProjectsSection() {
  const projects = [
    {
      num: '01',
      title: 'AI Chatbot Platform',
      desc: 'My first real AI project — a chatbot that actually remembers what you said three messages ago. Spent weeks debugging context windows, but seeing it hold a real conversation made it all worth it.',
      tags: ['Python', 'NLP', 'Transformers', 'FastAPI'],
    },
    {
      num: '02',
      title: 'Voice Cloning Engine',
      desc: 'Can AI sound like you from just a few seconds of audio? Turns out, yes. Built this for accessibility — imagining someone who lost their voice being able to "speak" again through AI is genuinely moving.',
      tags: ['Deep Learning', 'PyTorch', 'Audio ML', 'Python'],
    },
    {
      num: '03',
      title: 'Cloud Infrastructure Monitor',
      desc: 'Born out of frustration with surprise AWS bills. Built a dashboard that keeps an eye on EC2 instances and alerts you before costs spiral. My wallet thanks me.',
      tags: ['AWS', 'EC2', 'React', 'Node.js'],
    },
    {
      num: '04',
      title: 'Smart Text Extractor',
      desc: 'Turning messy scanned documents into clean, structured data. Started as a weekend experiment, ended up processing 500+ documents for a real client. Sometimes the simple ideas are the best ones.',
      tags: ['OCR', 'NLP', 'TensorFlow', 'Python'],
    },
    {
      num: '05',
      title: 'Drone Navigation AI',
      desc: 'Teaching a drone to not crash into things — harder than it sounds. Used YOLO for object detection and built path planning from scratch. Watching it fly autonomously for the first time was pure magic.',
      tags: ['Computer Vision', 'YOLO', 'Python', 'ROS'],
    },
    {
      num: '06',
      title: 'Sentiment Analysis Dashboard',
      desc: 'What does the internet really feel about things? Built a tool to find out — real-time mood tracking across social media. It\'s fascinating (and sometimes scary) to see trends form in real time.',
      tags: ['NLP', 'BERT', 'React', 'D3.js'],
    },
  ]

  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section-title fade-in">
          Things I've <span className="gradient-text">built</span>
        </h2>
        <p className="section-subtitle fade-in">
          Each project taught me something new — and broke my code at least twice.
        </p>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              className="project-card fade-in"
              key={project.title}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="project-icon">{project.num}</div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="tech-tag" key={tag}>
                    {tag}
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
