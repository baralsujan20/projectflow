
import { useState } from 'react';
import './App.css';

// 1. Navbar Component
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <h2 className="logo">Sujan.dev</h2>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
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

// 2. Hero Component
function Hero() {
  return (
    <section id="home" className="hero">
      <p className="intro">HELLO, I'M</p>

      <h1>Sujan Baral</h1>

      <h2>Aspiring Frontend Developer</h2>

      <p className="description">
        I build modern websites and enjoy turning
        creative ideas into interactive digital
        experiences. Currently learning React
        and improving my development skills.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="primary-btn">
          View My Projects
        </a>

        <a href="#contact" className="secondary-btn">
          Contact Me
        </a>
      </div>

      <div className="social-links">
        <a
          href="https://github.com/baralsujan20"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/sujan-baral20/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}

// 3. About Component
function About() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>

      <p>
        I'm an aspiring frontend developer passionate
        about building modern and user-friendly websites.
        I enjoy learning new technologies and solving
        problems through code.
      </p>

      <p>
        Currently, I'm focusing on JavaScript, React,
        and responsive web development while building
        practical projects to improve my skills.
      </p>
    </section>
  );
}

// 4. Skills Component
function Skills() {
  const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Git & GitHub'
  ];

  return (
    <section id="skills" className="skills">
      <h2>My Skills</h2>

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

// 5. Projects Component
function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Weather App',
      description:
        'A weather application that displays current weather information.',
      tech: 'HTML, CSS, JavaScript',
      github: 'https://github.com/baralsujan20',
      demo: null
    },
    {
      id: 2,
      title: 'E-commerce Website',
      description:
        'An online shopping website with product listings and a responsive layout.',
      tech: 'HTML, CSS, JavaScript',
      github: 'https://github.com/baralsujan20',
      demo: null
    },
    {
      id: 3,
      title: 'Task Manager',
      description:
        'A task management application to add, complete, and delete tasks.',
      tech: 'JavaScript, React',
      github: 'https://github.com/baralsujan20',
      demo: null
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <span>{project.tech}</span>

            <div className="project-buttons">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="github-btn"
              >
                GitHub
              </a>

              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="demo-btn"
                >
                  Live Demo
                </a>
              ) : (
                <button
                  className="demo-btn"
                  type="button"
                  disabled
                  title="This project has not been deployed yet"
                >
                  Coming Soon
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// 6. Contact Component
function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }

    setSubmitted(true);

    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>

      <p className="contact-description">
        Have a project or opportunity? Feel free to contact me.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setSubmitted(false);
          }}
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setSubmitted(false);
          }}
          required
        />

        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setSubmitted(false);
          }}
          required
        />

        <button type="submit">
          Send Message
        </button>
      </form>

      {submitted && (
        <p className="success-message" role="status">
          Thank you! Your form was submitted successfully.
        </p>
      )}
    </section>
  );
}

// 7. Footer Component
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2 className="footer-logo">Sujan.dev</h2>

        <p>
          Building modern websites and learning something new every day.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-socials">
          <a
            href="https://github.com/baralsujan20"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sujan-baral20/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Sujan Baral. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// 8. Main App Component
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
