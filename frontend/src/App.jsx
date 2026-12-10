import './styles/style.css';
import contact from './pages/contact.jsx';

function App() {
  const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'Java',
    'Python',
    'MySQL',
    'GitHub'
  ];

  const projects = [
    {
      title: 'QShield',
      description: 'Quantum Digital Signature Verification'
    },
    {
      title: 'Smart Cable Infrastructure Monitoring',
      description: 'Smart monitoring system for cable infrastructure.'
    },
    {
      title: 'Smart Bill App',
      description: 'Patent Project'
    },
    {
      title: 'HemoRacks',
      description: 'Blood Donation Management App'
    }
  ];

  return (
    <>
      <nav className="navbar">
        <h2>Nishitha.</h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Me</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tag">WELCOME TO MY PORTFOLIO</p>
          <h1>Hi, I'm <span>Nishitha Velmurugan</span></h1>
          <h2>Computer Science and Engineering Student</h2>
          <p>
            Welcome to my personal portfolio. Explore my academic
            journey, technical skills and projects.
          </p>
          <a href="#projects" className="btn">Explore My Work</a>
        </div>

        <div className="hero-art">
          <div className="orbit">
            <div className="initials">NV</div>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <h2>About Me</h2>
        <div className="info-card">
          <h3>Nishitha Velmurugan</h3>
          <p>
            I am a Computer Science and Engineering student interested
            in web development and software development. I am passionate
            about problem-solving, improving my technical skills, and
            exploring new technologies. I enjoy learning new concepts
            and applying them through projects.
          </p>
        </div>
      </section>

      <section className="section" id="education">
        <h2>My Academic Journey</h2>
        <div className="info-card">
          <h3>Bachelor of Engineering</h3>
          <p>Computer Science and Engineering</p>
          <p>Agni College of Technology</p>
          <p>Batch: 2024 – 2028</p>
        </div>
      </section>

      <section className="section" id="skills">
        <h2>Technical Skills</h2>
        <div className="card-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <h2>What I Have Built</h2>
        <div className="card-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <h2>Contact Me</h2>

        <div className="contact-container">

          <div className="contact-card">
            <h3>Email:</h3>
            <a href="mailto:YOUR_EMAIL@gmail.com" className="contact-btn">
              Send Email
            </a>
          </div>

          <div className="contact-card">
            <h3>GitHub:</h3>
            <a
              href="https://github.com/nishitha1310-cyber"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              Visit GitHub
            </a>
          </div>

          <div className="contact-card">
            <h3>LinkedIn:</h3>
            <a
              href="https://www.linkedin.com/in/nishitha-velmurugan-663a99327?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              Visit LinkedIn
            </a>
          </div>

        </div>

        <contact />
      </section>

      <footer>
        <p>© 2026 Nishitha Velmurugan. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;