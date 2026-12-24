
import React, { useState } from 'react'

const EMAIL = 'kenciajeraldin0203@gmail.com'

const projects = [
  {
    title: 'Smart Waste Management',
    stack: 'MERN Stack',
    description: 'A platform to report garbage problems and track waste collection.',
    link: 'https://github.com/kenciajeraldin0203-glitch/smart-waste-management',
    liveUrl: 'https://smart-waste-management-1-di3p.onrender.com'
  },
  {
    title: 'ShopVerse – E-Commerce Store',
    stack: 'Web Development',
    description: 'An online shopping website project.',
    link: 'https://github.com/kenciajeraldin0203-glitch/shopverse-',
    liveUrl: 'https://shopverse-4708.ai.studio'
  },
  {
    title: 'Income Expense Tracker',
    stack: 'Web Development',
    description: 'An application for recording and tracking income and expenses.',
    link: 'https://github.com/kenciajeraldin0203-glitch/Income-expense-tracker',
    liveUrl: 'https://income-expense-tracker-jze1.onrender.com'
  },
  {
    title: 'Task Management System',
    stack: 'Node.js & MongoDB',
    description: 'A task management application.',
    link: 'https://github.com/kenciajeraldin0203-glitch/task-management-system-nodejs',
    liveUrl: 'https://task-management-system-dekg.onrender.com'
  }
]

const skills = [
  'HTML5', 'CSS3', 'JavaScript', 'React.js',
  'Node.js', 'Express.js', 'MongoDB', 'Git & GitHub'
]

function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const subject = encodeURIComponent(form.subject)
    const body = encodeURIComponent(
      `Hello Kencia,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`
    )

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <div className="portfolio">
      <style>{`
        * {
          box-sizing: border-box;
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #0b0618;
        }

        .portfolio {
          background: #0b0618;
          color: white;
          min-height: 100vh;
          overflow-x: hidden;
        }

        nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 22px 8%;
          position: sticky;
          top: 0;
          background: #100922;
          z-index: 10;
          border-bottom: 1px solid #33204b;
        }

        .logo {
          font-size: 28px;
          font-weight: bold;
          color: #e879f9;
        }

        nav a {
          color: #eee;
          text-decoration: none;
          margin-left: 22px;
          font-size: 14px;
          transition: 0.3s;
        }

        nav a:hover {
          color: #f472b6;
          text-shadow: 0 0 12px #e879f9;
        }

        .hero {
          min-height: 620px;
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(250px, 0.8fr);
          align-items: center;
          gap: 45px;
          padding: 70px 5%;
          background:
            radial-gradient(circle at 80% 30%, #572080 0%, transparent 35%),
            radial-gradient(circle at 20% 70%, #351052 0%, transparent 40%);
        }

        .hero-content {
          min-width: 0;
        }

        .welcome {
          color: #e879f9;
          font-size: 20px;
          text-shadow: 0 0 10px #d946ef;
          animation: welcomeGlow 2.5s ease-in-out infinite alternate;
        }

        @keyframes welcomeGlow {
          from { text-shadow: 0 0 8px #d946ef; }
          to {
            text-shadow: 0 0 18px #e879f9, 0 0 35px #9333ea;
          }
        }

        .hero h1 {
          font-size: clamp(34px, 5vw, 60px);
          margin: 22px 0;
          white-space: normal;
          background: linear-gradient(90deg, #fff, #e879f9, #f472b6);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .hero h2 {
          color: #d8b4fe;
          font-size: 25px;
          line-height: 1.5;
        }

        .hero p {
          color: #c4b5d0;
          line-height: 1.8;
          font-size: 18px;
        }

        .profile-image {
          width: 100%;
          max-width: 300px;
          height: 420px;
          justify-self: center;
          object-fit: cover;
          object-position: center;
          border-radius: 28px;
          border: 4px solid #d946ef;
          box-shadow: 0 0 25px #9333ea, 0 0 45px rgba(217, 70, 239, 0.4);
          transition: 0.4s ease;
        }

        .profile-image:hover {
          transform: translateY(-8px);
          box-shadow: 0 0 30px #d946ef, 0 0 60px #9333ea;
        }

        .btn {
          display: inline-block;
          margin: 18px 10px 0 0;
          padding: 14px 25px;
          border-radius: 30px;
          background: linear-gradient(90deg, #9333ea, #db2777);
          color: white;
          text-decoration: none;
          font-weight: bold;
          transition: 0.35s ease;
          border: none;
          cursor: pointer;
        }

        .btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 0 15px #d946ef, 0 0 30px #9333ea;
        }

        section {
          padding: 65px 8%;
        }

        .section-title {
          font-size: 36px;
          margin-bottom: 30px;
          color: #f0abfc;
        }

        .about-card,
        .project-card,
        .skill-card {
          background: #1a102a;
          border: 1px solid #49305d;
          border-radius: 20px;
          padding: 25px;
        }

        .about-card {
          color: #d6cadd;
          line-height: 1.9;
          transition: 0.4s ease;
          box-shadow: 0 0 15px rgba(147, 51, 234, 0.15);
        }

        .about-card:hover {
          transform: translateY(-7px);
          border-color: #d946ef;
          box-shadow: 0 0 20px rgba(217, 70, 239, 0.5),
                      0 0 35px rgba(147, 51, 234, 0.3);
        }

        .skills {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 18px;
        }

        .skill-card {
          text-align: center;
          color: #f0abfc;
          font-weight: bold;
          padding: 30px 15px;
          transition: 0.35s ease;
          box-shadow: 0 0 12px rgba(217, 70, 239, 0.15);
        }

        .skill-card:hover {
          transform: translateY(-8px);
          border-color: #e879f9;
          box-shadow: 0 0 12px #d946ef,
                      0 0 28px rgba(147, 51, 234, 0.65);
          color: white;
        }

        .projects {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 25px;
        }

        .project-card {
          position: relative;
          overflow: hidden;
          transition: 0.4s ease;
          box-shadow: 0 0 12px rgba(147, 51, 234, 0.08);
        }

        .project-card:hover {
          transform: translateY(-9px);
          border-color: #d946ef;
          box-shadow: 0 0 15px rgba(217, 70, 239, 0.6),
                      0 0 35px rgba(147, 51, 234, 0.35);
        }

        .tag {
          display: inline-block;
          padding: 8px 15px;
          border-radius: 20px;
          color: #f0abfc;
          font-size: 13px;
          font-weight: bold;
          background: rgba(168, 85, 247, 0.18);
          border: 1px solid #a855f7;
          box-shadow: 0 0 12px rgba(217, 70, 239, 0.3);
        }

        .project-card h3 {
          color: #f0abfc;
        }

        .project-card p {
          color: #c4b5d0;
          line-height: 1.7;
        }

        .project-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 18px;
        }

        .project-card .project-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 42px;
          padding: 10px 16px;
          border-radius: 22px;
          border: 1px solid #a855f7;
          background: rgba(168, 85, 247, 0.14);
          color: #f9a8d4;
          text-decoration: none;
          font-size: 14px;
          font-weight: bold;
          box-shadow: 0 0 10px rgba(217, 70, 239, 0.18);
          transition: 0.3s ease;
        }

        .project-card .project-button:hover {
          transform: translateY(-4px);
          border-color: #e879f9;
          background: linear-gradient(90deg, rgba(147, 51, 234, 0.5), rgba(219, 39, 119, 0.45));
          color: white;
          box-shadow: 0 0 14px rgba(217, 70, 239, 0.75),
                      0 0 28px rgba(147, 51, 234, 0.45);
        }

        .project-card .live-demo-button {
          background: linear-gradient(90deg, #9333ea, #db2777);
          border-color: transparent;
          color: white;
        }

        .project-card .live-demo-button:hover {
          background: linear-gradient(90deg, #a855f7, #ec4899);
          box-shadow: 0 0 16px rgba(217, 70, 239, 0.9),
                      0 0 32px rgba(147, 51, 234, 0.55);
        }

        /* EDUCATION */

        .education-card {
          display: flex;
          align-items: center;
          gap: 25px;
          padding: 30px;
          border-radius: 22px;
          background: linear-gradient(135deg, #1a102a, #28113c);
          border: 1px solid #a855f7;
          box-shadow: 0 0 18px rgba(147, 51, 234, 0.25);
          transition: 0.35s ease;
        }

        .education-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 0 25px rgba(217, 70, 239, 0.55);
        }

        .edu-icon {
          font-size: 48px;
        }

        .edu-label {
          color: #e879f9;
          font-size: 12px;
          letter-spacing: 2px;
          font-weight: bold;
        }

        .edu-content h3 {
          color: #f0abfc;
          margin: 8px 0;
        }

        .edu-content p {
          color: #c4b5d0;
          line-height: 1.7;
        }

        .edu-status {
          color: #e9d5ff;
          font-size: 14px;
        }

        .edu-dot {
          display: inline-block;
          width: 8px;
          height: 8px;
          background: #d946ef;
          border-radius: 50%;
          margin-right: 8px;
          box-shadow: 0 0 10px #d946ef;
        }

        .education-results {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
          margin-top: 20px;
        }

        .result-card {
          background: #1a102a;
          border: 1px solid #49305d;
          padding: 20px;
          border-radius: 16px;
          color: #d6cadd;
          line-height: 1.7;
        }

        .result-card strong {
          color: #f0abfc;
        }

        /* CONTACT SECTION */

        .contact-intro {
          color: #c4b5d0;
          font-size: 17px;
          line-height: 1.8;
          margin-top: -15px;
          margin-bottom: 30px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 25px;
          align-items: stretch;
        }

        .contact-panel,
        .message-panel {
          position: relative;
          overflow: hidden;
          background: #1a102a;
          border: 1px solid #49305d;
          border-radius: 22px;
          padding: 28px;
          box-shadow: 0 0 18px rgba(147, 51, 234, 0.15);
          transition: 0.35s ease;
        }

        .contact-panel:hover,
        .message-panel:hover {
          border-color: #d946ef;
          box-shadow: 0 0 22px rgba(217, 70, 239, 0.35);
          transform: translateY(-5px);
        }

        .contact-panel h3,
        .message-panel h3 {
          color: #f0abfc;
          font-size: 23px;
          margin-top: 0;
          margin-bottom: 22px;
        }

        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          margin-bottom: 23px;
        }

        .contact-icon {
          width: 43px;
          height: 43px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          background: rgba(168, 85, 247, 0.2);
          border: 1px solid #a855f7;
          font-size: 20px;
        }

        .contact-item strong {
          display: block;
          color: #f0abfc;
          margin-bottom: 6px;
        }

        .contact-item a,
        .contact-item span {
          color: #c4b5d0;
          text-decoration: none;
          font-size: 14px;
          overflow-wrap: anywhere;
        }

        .contact-item a:hover {
          color: #f9a8d4;
          text-shadow: 0 0 10px #d946ef;
        }

        .connect-links {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 25px;
        }

        .connect-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 11px 17px;
          border: 1px solid #a855f7;
          border-radius: 25px;
          color: #f9a8d4;
          background: rgba(168, 85, 247, 0.12);
          text-decoration: none;
          font-weight: bold;
          font-size: 14px;
          transition: 0.3s ease;
        }

        .connect-link:hover {
          transform: translateY(-4px);
          color: white;
          background: linear-gradient(90deg, #9333ea, #db2777);
          box-shadow: 0 0 16px #d946ef;
        }

        .message-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .message-form label {
          display: block;
          color: #e9d5ff;
          font-size: 14px;
          margin-bottom: 7px;
          font-weight: bold;
        }

        .message-form input,
        .message-form textarea {
          width: 100%;
          padding: 14px 15px;
          border: 1px solid #49305d;
          border-radius: 12px;
          outline: none;
          background: #100922;
          color: white;
          font-family: Arial, sans-serif;
          font-size: 14px;
          transition: 0.3s ease;
        }

        .message-form input:focus,
        .message-form textarea:focus {
          border-color: #d946ef;
          box-shadow: 0 0 12px rgba(217, 70, 239, 0.3);
        }

        .message-form textarea {
          min-height: 125px;
          resize: vertical;
        }

        .message-form input::placeholder,
        .message-form textarea::placeholder {
          color: #8f819e;
        }

        .send-button {
          width: fit-content;
          font-size: 15px;
        }

        .form-note {
          color: #a99ab7;
          font-size: 12px;
          line-height: 1.6;
          margin: 0;
        }

        /* THANK YOU SECTION */

        .thank-you {
          text-align: center;
          padding: 55px 25px;
          border-radius: 25px;
          border: 1px solid #a855f7;
          background:
            radial-gradient(circle at top, rgba(147, 51, 234, 0.25), transparent 65%),
            #1a102a;
          box-shadow: 0 0 20px rgba(147, 51, 234, 0.2);
          transition: 0.4s ease;
        }

        .thank-you:hover {
          transform: translateY(-6px);
          box-shadow: 0 0 25px rgba(217, 70, 239, 0.5),
                      0 0 45px rgba(147, 51, 234, 0.25);
        }

        .thank-you h2 {
          color: #f0abfc;
          font-size: 32px;
          margin-bottom: 12px;
        }

        .thank-you p {
          color: #c4b5d0;
          line-height: 1.8;
        }

        footer {
          padding: 25px;
          text-align: center;
          color: #a99ab7;
          background: #100922;
          border-top: 1px solid #33204b;
          font-size: 14px;
        }

        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 700px) {
          nav {
            padding: 18px 5%;
          }

          nav div.links {
            display: none;
          }

          .hero {
            grid-template-columns: 1fr;
            text-align: center;
            padding: 65px 7%;
            gap: 35px;
          }

          .hero-content {
            order: 1;
          }

          .profile-image {
            order: 2;
            width: 250px;
            height: 330px;
          }

          .hero h1 {
            white-space: normal;
          }

          section {
            padding: 50px 7%;
          }

          .projects {
            grid-template-columns: 1fr;
          }

          .education-card {
            flex-direction: column;
            align-items: flex-start;
          }

          .education-results {
            grid-template-columns: 1fr;
          }

          .project-actions {
            width: 100%;
          }

          .project-card .project-button {
            flex: 1 1 140px;
          }

          .contact-panel,
          .message-panel {
            padding: 22px;
          }

          .section-title {
            font-size: 30px;
          }

          .thank-you h2 {
            font-size: 26px;
          }
        }
      `}</style>

      <nav>
        <div className="logo">KJ.</div>
        <div className="links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero" id="home">
        <div className="hero-content">
          <div className="welcome">✦ Welcome to my portfolio</div>

          <h1>Kencia Jeraldin M</h1>

          <h2>Student | Aspiring Software Developer</h2>

          <p>
            Artificial Intelligence and Data Science student
            passionate about technology, programming and
            building creative software solutions.
          </p>

          <a className="btn" href="#projects">
            Explore My Projects ↗
          </a>

          <a
            className="btn"
            href="https://github.com/kenciajeraldin0203-glitch"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </div>

        <img
          className="profile-image"
          src="/profile.jpg"
          alt="Kencia Jeraldin"
        />
      </header>

      <section id="about">
        <h2 className="section-title">About Me</h2>
        <div className="about-card">
          Hello! I'm Kencia Jeraldin M, a student in the
          Artificial Intelligence and Data Science department.
          I enjoy exploring new technologies, learning programming
          and developing applications. My goal is to improve my
          technical skills and create useful solutions to
          real-world problems.
        </div>
      </section>

      <section id="skills">
        <h2 className="section-title">My Skills</h2>
        <div className="skills">
          {skills.map(skill => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects">
        <h2 className="section-title">My Projects</h2>
        <div className="projects">
          {projects.map(project => (
            <div className="project-card" key={project.title}>
              <div className="tag">{project.stack}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-actions">
                <a
                  className="project-button"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>

                <a
                  className="project-button live-demo-button"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="education">
        <h2 className="section-title">Education</h2>

        <div className="education-card">
          <div className="edu-icon">🎓</div>

          <div className="edu-content">
            <span className="edu-label">MY ACADEMIC JOURNEY</span>
            <h3>Artificial Intelligence & Data Science</h3>
            <p>Prathyusha Engineering College</p>

            <div className="edu-status">
              <span className="edu-dot"></span>
              Student | Aspiring Software Developer
            </div>
          </div>
        </div>

        <div className="education-results">
          <div className="result-card">
            <strong>Prathyusha Engineering College</strong>
            <br />
            Artificial Intelligence and Data Science
            <br />
            CGPA: 8.0
          </div>

          <div className="result-card">
            <strong>Don Bosco Matric Hr. Sec. School</strong>
            <br />
            Class XII
            <br />
            Percentage: 79%
          </div>
        </div>

        <a
          className="btn"
          href="/Kencia_Jeraldin_Resume.pdf"
          download="Kencia_Jeraldin_Resume.pdf"
        >
          Download My Resume ↓
        </a>
      </section>

      <section id="contact">
        <h2 className="section-title">Get In Touch</h2>

        <p className="contact-intro">
          Let's discuss opportunities, collaborations, or just say hello!
          I'd be happy to connect with you.
        </p>

        <div className="contact-grid">

          <div className="contact-panel">
            <h3>Contact Information</h3>

            <div className="contact-item">
              <div className="contact-icon">✉</div>
              <div>
                <strong>Email</strong>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">💻</div>
              <div>
                <strong>GitHub</strong>
                <a
                  href="https://github.com/kenciajeraldin0203-glitch"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @kenciajeraldin0203-glitch
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">in</div>
              <div>
                <strong>LinkedIn</strong>
                <a
                  href="https://www.linkedin.com/in/kencia-jeraldin-5800a6334/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View My LinkedIn Profile ↗
                </a>
              </div>
            </div>

            <div className="connect-links">
              <a
                className="connect-link"
                href="https://github.com/kenciajeraldin0203-glitch"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a
                className="connect-link"
                href="https://www.linkedin.com/in/kencia-jeraldin-5800a6334/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="message-panel">
            <h3>Send a Message</h3>

            <form className="message-form" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="your.email@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project or just say hello!"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button className="btn send-button" type="submit">
                Send Message ↗
              </button>

              <p className="form-note">
                Your email application will open with your message ready
                to send. This form does not send messages automatically.
              </p>
            </form>
          </div>

        </div>
      </section>

      <section id="thank-you">
        <div className="thank-you">
          <div className="welcome">✦ THANK YOU ✦</div>
          <h2>Thank You for Visiting!</h2>
          <p>
            Thank you for taking the time to explore my portfolio.
            I look forward to learning, building and connecting
            with new opportunities.
          </p>
          <a className="btn" href="#home">
            Back to Top ↑
          </a>
        </div>
      </section>

      <footer>
        © 2026 Kencia Jeraldin M | My Portfolio
        <br />
        <a
          href="https://www.linkedin.com/in/kencia-jeraldin-5800a6334/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#e879f9', textDecoration: 'none' }}
        >
          LinkedIn
        </a>
        {' | '}
        <a
          href="https://github.com/kenciajeraldin0203-glitch"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#e879f9', textDecoration: 'none' }}
        >
          GitHub
        </a>
      </footer>
    </div>
  )
}

export default App
