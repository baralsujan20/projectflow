
import { useState } from 'react';
import './App.css';

// Project information
const projects = [
  {
    id: 1,
    title: 'Weather App',
    category: 'Frontend Development',
    description:
      'A responsive weather forecasting application. Search for a city and view current weather conditions and a five-day forecast.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Weather API'],
    github: 'https://github.com/baralsujan20/weather-app',
    demo: 'https://weather-forecasteapp.netlify.app/',
    featured: true,
  },
  {
    id: 2,
    title: 'E-commerce Website',
    category: 'Frontend Development',
    description:
      'An online shopping website concept with product cards, navigation, and a responsive user interface.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/baralsujan20',
    demo: null,
    featured: false,
  },
  {
    id: 3,
    title: 'Task Manager',
    category: 'React Development',
    description:
      'A task management application concept for organizing daily activities and tracking progress.',
    technologies: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/baralsujan20',
    demo: null,
    featured: false,
  },
];

// Navbar
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="#home" className="logo" onClick={closeMenu}>
          Sujan<span>.dev</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a
            href="https://github.com/baralsujan20"
            target="_blank"
            rel="noreferrer"
            className="nav-github"
          >
            GitHub ↗
          </a>
        </nav>
      </div>
    </header>
  );
}

// Hero section
function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-label">
            <span className="status-dot"></span>
            Available for internship opportunities
          </p>

          <h1>
            Hi, I'm <span>Sujan Baral.</span>
            <br />
            I build for the web.
          </h1>

          <p className="hero-description">
            I'm an aspiring frontend developer focused on building
            responsive, user-friendly websites and practical web
            applications using modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Explore My Work <span>↗</span>
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/baralsujan20"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/sujan-baral20/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-top">
              <span></span>
              <span></span>
              <span></span>
              <p>developer.js</p>
            </div>

            <div className="code-content">
              <p><span className="code-purple">const</span> developer = {'{'}</p>
              <p className="code-indent">
                name: <span className="code-green">'Sujan Baral'</span>,
              </p>
              <p className="code-indent">
                role: <span className="code-green">'Frontend Developer'</span>,
              </p>
              <p className="code-indent">
                learning: <span className="code-green">'React'</span>,
              </p>
              <p className="code-indent">
                building: <span className="code-green">'Web Apps'</span>,
              </p>
              <p className="code-indent">
                available: <span className="code-orange">true</span>
              </p>
              <p>{'}'};</p>
              <br />
              <p>
                <span className="code-purple">console</span>.log(
              </p>
              <p className="code-indent code-green">
                'Let's build something!'
              </p>
              <p>);</p>
            </div>

            <div className="hero-card-footer">
              <span className="status-dot"></span>
              Currently learning and building
            </div>
          </div>

          <div className="floating-tag tag-one">React.js</div>
          <div className="floating-tag tag-two">JavaScript</div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator">
        Scroll to explore <span>↓</span>
      </a>
    </section>
  );
}

// About section
function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-grid">
          <div className="about-main">
            <h3>Turning ideas into digital experiences.</h3>

            <p>
              I'm a BBS student at Nepal Commerce Campus with a strong
              interest in web development and technology. My journey
              into development started with learning HTML, CSS, and
              JavaScript.
            </p>

            <p>
              I'm currently expanding my skills in React and building
              practical projects to improve my problem-solving and
              development abilities.
            </p>

            <p>
              My goal is to become a professional web developer,
              contribute to real-world projects, and gain practical
              experience through an internship.
            </p>
          </div>

          <div className="about-details">
            <div className="detail-card">
              <span className="detail-icon">⌘</span>
              <div>
                <h4>Frontend Development</h4>
                <p>Building responsive web interfaces.</p>
              </div>
            </div>

            <div className="detail-card">
              <span className="detail-icon">⌁</span>
              <div>
                <h4>Continuous Learning</h4>
                <p>Learning new tools and technologies.</p>
              </div>
            </div>

            <div className="detail-card">
              <span className="detail-icon">↗</span>
              <div>
                <h4>Project Focused</h4>
                <p>Learning by building practical projects.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Skills section
function Skills() {
  const skillGroups = [
    {
      title: 'Frontend',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    },
    {
      title: 'Tools',
      skills: ['VS Code', 'Git', 'GitHub', 'Netlify', 'Vercel'],
    },
    {
      title: 'Currently Learning',
      skills: ['Advanced JavaScript', 'React', 'Responsive Design'],
    },
  ];

  return (
    <section className="section skills-section" id="skills">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2>My <span>Skills</span></h2>
          <p className="section-subtitle">
            Technologies and tools I'm learning and using to build projects.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Projects section
function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">MY RECENT WORK</p>
          <h2>Featured <span>Projects</span></h2>
          <p className="section-subtitle">
            A selection of projects I've worked on while learning web development.
          </p>
        </div>

        <div className="projects-container">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className={`project-preview preview-${project.id}`}>
                <div className="preview-window">
                  <div className="preview-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div className="preview-content">
                    <span className="preview-symbol">
                      {project.id === 1 ? '☀' : project.id === 2 ? '▣' : '✓'}
                    </span>
                    <p>{project.title}</p>
                    <small>{project.category}</small>
                  </div>
                </div>
              </div>

              <div className="project-info">
                <div className="project-title-row">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                  </div>

                  {project.featured && (
                    <span className="featured-label">Live project</span>
                  )}
                </div>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="tech-stack">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-buttons">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link github-link"
                  >
                    GitHub <span>↗</span>
                  </a>

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link demo-link"
                    >
                      Live Demo <span>↗</span>
                    </a>
                  ) : (
                    <span
                      className="project-link coming-soon"
                      aria-disabled="true"
                    >
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact section
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    setSubmitted(true);

    setFormData({
      name: '',
      email: '',
      message: '',
    });
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">LET'S CONNECT</p>
          <h2>Get In <span>Touch</span></h2>
          <p className="section-subtitle">
            Interested in working together or have an opportunity?
            Feel free to reach out.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's talk about your next project.</h3>

            <p>
              I'm open to frontend developer internship opportunities,
              collaborations, and conversations about web development.
            </p>

            <a
              href="https://github.com/baralsujan20"
              target="_blank"
              rel="noreferrer"
              className="contact-social"
            >
              <span>GitHub</span>
              <span>View my repositories ↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/sujan-baral20/"
              target="_blank"
              rel="noreferrer"
              className="contact-social"
            >
              <span>LinkedIn</span>
              <span>Connect with me ↗</span>
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-email">Your Email</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn btn-primary submit-button">
              Send Message <span>↗</span>
            </button>

            {submitted && (
              <p className="success-message" role="status">
                Thank you! Your form was submitted in this demo.
                No email has been sent yet.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="logo">
          Sujan<span>.dev</span>
        </a>

        <p>
          Designed and built by Sujan Baral.
        </p>

        <div className="footer-links">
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

          <a href="#home">Back to top ↑</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Sujan Baral. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// Main application
function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;


