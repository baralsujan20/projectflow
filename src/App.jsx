
import { useState } from 'react';
import './App.css';

// Project data
const projects = [
  {
    title: 'Weather App',
    category: 'JavaScript',
    description:
      'A responsive weather application with live weather updates, city search, temperature conversion, and a 5-day forecast.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Open-Meteo API'],
    github: 'https://github.com/baralsujan20/weather-app',
    demo: 'https://weather-forecasteapp.netlify.app/',
  },
  {
    title: 'E-commerce Website',
    category: 'Frontend Development',
    description:
      'An e-commerce website interface featuring product sections, navigation, and a responsive shopping layout.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/baralsujan20',
    demo: null,
  },
  {
    title: 'Task Manager',
    category: 'JavaScript',
    description:
      'A task management application that allows users to add, complete, and delete tasks.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Local Storage'],
    github: 'https://github.com/baralsujan20',
    demo: null,
  },
];

// Navbar Component
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo" onClick={closeMenu}>
        Sujan.dev
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li><a href="#home" onClick={closeMenu}>Home</a></li>
        <li><a href="#about" onClick={closeMenu}>About</a></li>
        <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
        <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
        <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
      </ul>
    </nav>
  );
}

// Hero Component
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-subtitle">Hello, I'm</p>

        <h1>Sujan Baral</h1>

        <h2>Frontend Developer</h2>

        <p>
          I build responsive and user-friendly websites using modern
          web technologies. I'm passionate about learning, creating,
          and turning ideas into real-world projects.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            View My Work
          </a>

          <a href="#contact" className="btn btn-secondary">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/baralsujan20"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sujan-baral20/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

// About Component
function About() {
  return (
    <section className="about section" id="about">
      <div className="section-heading">
        <h2>About Me</h2>
        <p>Get to know me</p>
      </div>

      <div className="about-content">
        <p>
          I'm Sujan Baral, an aspiring Frontend Developer currently
          studying BBS at Nepal Commerce Campus.
        </p>

        <p>
          I'm developing my skills in HTML, CSS, JavaScript, and React.
          I enjoy building practical projects and continuously improving
          my problem-solving and development skills.
        </p>

        <p>
          My goal is to become a skilled web developer and contribute
          to real-world projects while growing as a developer.
        </p>
      </div>
    </section>
  );
}

// Skills Component
function Skills() {
  const skills = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React',
    'Git',
    'GitHub',
  ];

  return (
    <section className="skills section" id="skills">
      <div className="section-heading">
        <h2>My Skills</h2>
        <p>Technologies I'm learning and working with</p>
      </div>

      <div className="skills-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

// Projects Component
function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <h2>My Projects</h2>
        <p>Some projects I've built during my learning journey</p>
      </div>

      <div className="projects-container">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-info">
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-buttons">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  GitHub
                </a>

                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Live Demo ↗
                  </a>
                ) : (
                  <button className="btn btn-disabled" disabled>
                    Coming Soon
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// Contact Component
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: '',
      email: '',
      message: '',
    });
  };

  return (
    <section className="contact section" id="contact">
      <div className="section-heading">
        <h2>Contact Me</h2>
        <p>Let's connect and work together</p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn btn-primary">
          Send Message
        </button>

        {submitted && (
          <p className="success-message">
            Thank you! Your message has been entered successfully.
          </p>
        )}
      </form>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="footer">
      <h3>Sujan.dev</h3>

      <p>
        Designed and built by Sujan Baral.
      </p>

      <div className="footer-links">
        <a
          href="https://github.com/baralsujan20"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/sujan-baral20/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </div>

      <p>
        © {new Date().getFullYear()} Sujan Baral. All rights reserved.
      </p>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

