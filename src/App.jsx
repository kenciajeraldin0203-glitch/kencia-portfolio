import React from 'react'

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

        /* FIRST PAGE - TEXT LEFT, PHOTO RIGHT */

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
          from {
            text-shadow: 0 0 8px #d946ef;
          }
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
          transition: transform 0.3s ease, box-shadow 0.3s ease,
                      border-color 0.3s ease, background 0.3s ease;
        }

        .project-card .project-button:hover {
          transform: translateY(-4px);
          border-color: #e879f9;
          background: linear-gradient(90deg, rgba(147, 51, 234, 0.5), rgba(219, 39, 119, 0.45));
          color: white;
          text-shadow: none;
          box-shadow: 0 0 14px rgba(217, 70, 239, 0.75),
                      0 0 28px rgba(147, 51, 234, 0.45);
        }

        .project-card .live-demo-button {
          background: linear-gradient(90deg, #9333ea, #db2777);
          border-color: transparent;
          color: white;
          box-shadow: 0 0 12px rgba(217, 70, 239, 0.38),
                      0 0 22px rgba(147, 51, 234, 0.22);
        }

        .project-card .live-demo-button:hover {
          background: linear-gradient(90deg, #a855f7, #ec4899);
          box-shadow: 0 0 16px rgba(217, 70, 239, 0.9),
                      0 0 32px rgba(147, 51, 234, 0.55);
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

          .project-actions {
            width: 100%;
          }

          .project-card .project-button {
            flex: 1 1 140px;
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
            rel="noreferrer"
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
            <h3>Artificial Intelligence</h3>
            <h3>& Data Science</h3>
            <p className="edu-dept">Department of AI&DS</p>

            <div className="edu-status">
              <span className="edu-dot"></span>
              Student | Aspiring Software Developer
            </div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="contact">
          <h2 className="section-title">Let's Connect!</h2>
          <p>Thank you for visiting my portfolio.</p>

          <a
            className="btn"
            href="https://github.com/kenciajeraldin0203-glitch"
            target="_blank"
            rel="noreferrer"
          >
            Visit My GitHub ↗
          </a>
        </div>
      </section>

      <footer>
        © 2026 Kencia Jeraldin M | My Portfolio
      </footer>
    </div>
  )
}

export default App
