import { useState, useRef, type FormEvent } from 'react'

const EMAIL = 'poojamadhu2017@gmail.com'

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const name = nameRef.current?.value || ''
    const senderEmail = emailRef.current?.value || ''
    const message = messageRef.current?.value || ''

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    )

    window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, '_self')

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      if (nameRef.current) nameRef.current.value = ''
      if (emailRef.current) emailRef.current.value = ''
      if (messageRef.current) messageRef.current.value = ''
    }, 3000)
  }

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <h2 className="section-title fade-in">
          Say <span className="gradient-text">hello</span>
        </h2>
        <p className="section-subtitle fade-in">
          Got an idea, a question, or just want to chat about AI? I'd genuinely love to hear from you.
        </p>

        <div className="contact-grid">
          <div className="contact-info fade-in-left">
            <h3>Let's talk!</h3>
            <p>
              Whether it's a collaboration, a job opportunity, or you just want
              to nerd out about NLP — my inbox is always open.
            </p>

            <a href={`mailto:${EMAIL}`} className="contact-link">
              <span className="contact-link-icon">📧</span>
              <span className="contact-link-text">
                <strong>Email</strong>
                {EMAIL}
              </span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span className="contact-link-icon">💼</span>
              <span className="contact-link-text">
                <strong>LinkedIn</strong>
                Connect with me
              </span>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span className="contact-link-icon">🔗</span>
              <span className="contact-link-text">
                <strong>GitHub</strong>
                View my repositories
              </span>
            </a>
          </div>

          <form className="contact-form fade-in-right" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input ref={nameRef} type="text" id="name" placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                ref={emailRef}
                type="email"
                id="email"
                placeholder="your@email.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                ref={messageRef}
                id="message"
                placeholder="Tell me about your project..."
                required
              />
            </div>
            <button type="submit" className="btn-primary">
              {submitted ? '✓ Opening Email Client...' : 'Send Message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

