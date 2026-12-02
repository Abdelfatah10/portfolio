"use client";

import { useEffect, useState } from "react";

const skills = [
  ["html.svg", "HTML", ""],
  ["css.svg", "CSS", ""],
  ["js.svg", "JS", ""],
  ["reactJS.svg", "ReactJS", ""],
  ["nextJS.svg", "NextJS", ""],
  ["tailwindCSS.svg", "Tailwind CSS", ""],
  ["NodeJS.svg", "NodeJS", ""],
  ["ExpressJS.svg", "ExpressJS", ""],
  ["electronjs.svg", "ElectronJS", "width:65%"],
  ["mysql.svg", "Mysql", "width:65%"],
  ["postgresql.svg", "PostgreSQL", "width:65%"],
  ["sqlite.svg", "SQLite", "width:65%"],
  ["supabase.svg", "Supabase", "width:65%"],
  ["firebase.svg", "Firebase", "width:65%"],
  ["git.svg", "Git", "width:65%"],
  ["docker.svg", "Docker", "width:65%"],
  ["telegram.svg", "bot Telegram", "width:65%"],
  ["n8n.png", "n8n", "width:65%"],
] as const;

const navItems = [
  ["hero", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
] as const;

const projects = [
  {
    title: "Eline Education Nursery",
    url: "",
    date: "Jun 2025",
    icon: "eline.png",
    banner: "nursery.png",
    stacks: ["Express.js", "MySQL", "Nodemailer"],
    description: "A complete nursery website with admissions, communication, and an organized backend for managing school information.",
    github: "",
    images: ["nursery.png"],
  },
  {
    title: "Meteo",
    url: "https://meteo-7vyv.onrender.com/",
    date: "Jul 2025",
    icon: "meteo-icon.png",
    banner: "meteo.png",
    stacks: ["HTML", "CSS", "JavaScript", "Weather API"],
    description: "A responsive weather dashboard for searching cities and viewing current conditions and forecasts.",
    github: "",
    images: ["meteo.png"],
  },
  {
    title: "Shortify",
    url: "https://linkify-dodo.vercel.app/",
    date: "Nov 2025",
    icon: "linkify-icon.png",
    banner: "linkify.png",
    stacks: ["Next.js", "Express.js", "PostgreSQL"],
    description: "A modern URL-shortening platform with clean links, usage tracking, and a simple management experience.",
    github: "",
    images: ["linkify.png"],
  },
  {
    title: "Shellarena GDGC Batna",
    url: "",
    date: "Feb 2026",
    icon: "gdgc.svg",
    banner: "shellarena.png",
    stacks: ["Node.js", "Linux", "Security"],
    description: "An interactive command-line learning arena designed to help students practice Linux and shell skills.",
    github: "",
    images: ["shellarena.png"],
  },
  {
    title: "Lunetterie Nadjm Ecommerce",
    url: "",
    date: "Jun 2026",
    icon: "lunetterie-nadjm-icon.png",
    banner: "lunetterie-nadjm.png",
    stacks: ["Next.js", "Node.js", "MySQL"],
    description: "A polished ecommerce experience for browsing, selecting, and ordering optical products.",
    github: "",
    images: ["lunetterie-nadjm.png", "lunetterie-desktop.png"],
  },
  {
    title: "Lunetterie Desktop App",
    url: "",
    date: "Jul 2026",
    icon: "lunetterie-nadjm-icon.png",
    banner: "lunetterie-desktop.png",
    stacks: ["Electron", "Node.js", "MySQL"],
    description: "A cross-platform desktop application for managing optical shop inventory and daily operations.",
    github: "",
    images: ["lunetterie-desktop.png", "lunetterie-nadjm.png"],
  },
  {
    title: "Dashboard School Alforsan",
    url: "",
    date: "Sep 2026",
    icon: "forsan-icon.png",
    banner: "dashboard-forsan.png",
    stacks: ["Next.js", "Node.js", "MySQL"],
    description: "A school administration dashboard for monitoring students, classes, staff, and operational activity.",
    github: "",
    images: ["dashboard-forsan.png", "forsan-school.jpeg"],
  },
  {
    title: "GDGC Batna CRM",
    url: "https://crm.gdgc-univ-batna2.dz/",
    date: "Nov 2026",
    icon: "gdgc.svg",
    banner: "crm-gdgc.png",
    stacks: ["Next.js", "Node.js", "PostgreSQL"],
    description: "A community relationship management platform for organizing members, events, and institutional operations.",
    github: "",
    images: ["crm-gdgc.png"],
  },
] as const;

export default function Home() {
  const [theme, setTheme] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "dark";
    setTheme(saved);
    document.body.setAttribute("data-bs-theme", saved);

    const onScroll = () => {
      setShowTop(window.scrollY > 400);
      setIsFixed(window.scrollY > 30);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);

    const aosTimer = window.setTimeout(() => {
      const aos = (window as Window & { AOS?: { init: () => void } }).AOS;
      aos?.init();
    }, 300);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(aosTimer);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!selectedProject) return;

    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = menuOpen ? "hidden" : "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedProject, menuOpen]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.body.setAttribute("data-bs-theme", next);
  }

  return (
    <>
      <header id="header" className={isFixed ? "fixed-top" : ""}>
        <nav id="navbar" className="navbar navbar-expand-md">
          <div className="container">
            <a href="/" className="navbar-brand logo"><span>&lt;</span><span className="logo-name">Djaballah Abdelfatah</span><span>/&gt;</span></a>
            <ul className="navbar-nav nav-underline d-none d-md-flex ms-auto align-items-center">
              {navItems.map(([id, label]) => (
                <li className="nav-item" key={id}><a href={`#${id}`} className="nav-link">{label}</a></li>
              ))}
            </ul>
            <button className="navbar-toggler border-0 ms-auto d-md-none" type="button" aria-label="Toggle Navigation Menu" onClick={() => setMenuOpen(!menuOpen)}>
              <i className={`bi ${menuOpen ? "bi-x" : "bi-list"} toggle-icon`} />
            </button>
            <button className="btn border-0" id="switchTheme" type="button" aria-label="Switch theme" onClick={toggleTheme}>
              <i className={`bi ${theme === "dark" ? "bi-sun-fill" : "bi-moon-stars-fill"}`} />
            </button>
            {menuOpen && <button className="offcanvas-backdrop fade show" type="button" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
            {menuOpen && (
              <div className="offcanvas offcanvas-end show" id="offcanvasNavbar" tabIndex={-1}>
                <div className="offcanvas-body">
                  <ul className="navbar-nav nav-underline justify-content-end flex-grow-1">
                    {navItems.map(([id, label]) => (
                      <li className="nav-item" key={id}><a href={`#${id}`} className="nav-link" onClick={() => setMenuOpen(false)}>{label}</a></li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </nav>
      </header>

      <main>
        <section id="hero">
          <div className="container">
            <div className="row about-content">
              <div className="col-lg-5 order-lg-2"><div className="hero-portrait"><div className="pic" data-aos="fade-up" /></div></div>
              <div className="col-lg-7 order-lg-1 hero-content">
                <span className="h3" data-aos="fade-up">Hello, I'm</span>
                <h1 className="name" data-aos="fade-up"><span>Djaballah Abdelfatah</span></h1>
                <p className="tagline mb-3" data-aos="fade-up"><span className="underline">Full-Stack Developer</span> and <span className="underline">Cybersecurity</span> enthusiast, building secure and efficient web applications.</p>
                <div className="social-icons pb-2 pt-2 mb-2">
                  <a href="https://github.com/abdelfatah10" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub" className="github"><i className="bi bi-github" /></a>
                  <a href="https://www.linkedin.com/in/abdelfatah-djaballah-9077a3247" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn" className="linkedin"><i className="bi bi-linkedin" /></a>
                  <a href="#discord" aria-label="Discord" title="Discord" className="discord" onClick={(event) => { event.preventDefault(); alert("My Discord username: dr.abdelfatah"); }}><i className="bi bi-discord" /></a>
                </div>
                <div className="d-flex call-to-action"><a href="#contact" className="btn me-4 primary-bg-btn" data-aos="fade-up"><i className="bi bi-envelope" /> Contact Me</a></div>
              </div>
            </div>
          </div>
        </section>

        <section id="things-i-love">
          <div className="container">
            <h6 className="text-center"><span className="btn btn-sm theme-button theme-text">Interests</span></h6>
            <h2 className="section-heading text-center">Things I Love</h2>
            <div className="row justify-content-center pt-3 gy-4">
              {[
                ["bi-shield-lock", "Cybersecurity", "I am passionate about securing systems and protecting data. From encryption to vulnerability assessment, cybersecurity is my shield against digital threats."],
                ["bi-code-slash", "Developing", "I am passionate about crafting robust backend solutions and elegant code. I love solving complex problems and creating applications that make a difference."],
                ["bi-people", "Collaboration", "I believe in the power of teamwork and open communication. Collaborating with others allows me to learn new perspectives and share knowledge."],
              ].map(([icon, title, text]) => (
                <div className="col-lg-4 col-md-6" data-aos="fade-up" key={title}><div className="card"><div className="circle-container"><div className="circle"><i className={`bi ${icon}`} /></div></div><div className="card-body"><p className="card-title">{title}</p><p className="card-text">{text}</p></div></div></div>
              ))}
            </div>
          </div>
        </section>

        <section id="about">
          <div className="container">
            <h6 className="text-center"><span className="btn btn-sm theme-button theme-text">But who am I?</span></h6>
            <h2 className="section-heading text-center">About Me</h2>
            <p className="text-center muted-text mt-3 mb-4">My story in a nutshell ;)</p>
            <div className="row justify-content-center" data-aos="fade-down">
              <div className="col-lg-5 about-portrait"><img src="/assets/images/B.jpg" className="img-fluid pic" alt="About Me Portrait" /></div>
              <div className="col-lg-7"><p className="bio">
                Hey there, I'm Abdelfatah, a 21-year-old backend developer from Algeria. I specialize in building powerful server-side applications with Node.js, Express.js, and MySQL, ensuring fast and secure solutions.
                <br /><br />I create Telegram bots, Python automation scripts, Java applications, and cross-platform desktop apps using Electron. My focus is on writing clean, efficient, and scalable code.
                <br /><br />I love designing APIs, managing databases, integrating third-party services, and bringing ideas to life on the backend. Constantly learning and experimenting, I enjoy exploring new technologies and optimizing systems.
                <br /><br />When I'm not coding, you can find me diving into tech blogs, testing new programming tools, or exploring automation and AI projects.
              </p></div>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="container">
            <h6 className="text-center"><span className="btn btn-sm theme-button theme-text">What do I know?</span></h6>
            <h2 className="section-heading text-center">Skills</h2>
            <p className="text-center muted-text mt-3 mb-4">Here are some of the technologies that are part of my current stack:</p>
            <div className="row skills-grid justify-content-center row-cols-2 row-cols-md-3 row-cols-lg-6 mt-4 gy-4" data-aos="fade-up">
              {skills.map(([file, name, style]) => <div className="col" key={name}><div className="skill"><img className="skill-image" src={`/assets/images/skills/${file}`} alt={name} style={style ? { width: "65%" } : undefined} /><p className="skill-name">{name}</p></div></div>)}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="container">
            <h6 className="text-center"><span className="btn btn-sm theme-button theme-text">What I've done?</span></h6>
            <h2 className="section-heading text-center">Projects</h2>
            <p className="text-center muted-text mt-3 mb-5">A few things I've built along the way</p>
            <div className="project-timeline">
              {projects.map((project, index) => (
                <article className={`project-timeline-item ${index % 2 === 0 ? "project-timeline-left" : "project-timeline-right"}`} key={project.title} data-aos="fade-up">
                  <div className="project-timeline-card">
                    <div className="card project-card">
                      <div className="banner-container">
                        <button
                          type="button"
                          className="overlay"
                          aria-label={`View ${project.title} project`}
                          onClick={() => {
                            setSelectedProject(project);
                            setActiveImage(0);
                          }}
                        >
                          <i className="bi bi-eye-fill" />
                          <span>View project</span>
                        </button>
                        <img src={`/assets/images/projects/${project.banner}`} className="card-img-top banner" alt={project.title} loading="lazy" decoding="async" />
                      </div>
                      <div className="card-body">
                        <div className="d-flex align-items-center">
                          {project.icon && <div className="col-2"><img src={`/assets/images/projects/${project.icon}`} className="img-fluid icon" alt={`${project.title} Logo`} loading="lazy" decoding="async" /></div>}
                          <div className={project.icon ? "col-7 p-0" : "col-9 p-0"}>
                            <button
                              type="button"
                              className="card-title title project-title-button"
                              onClick={() => {
                                setSelectedProject(project);
                                setActiveImage(0);
                              }}
                            >
                              {project.title}
                            </button>
                            <p className="date m-0">{project.date}</p>
                          </div>
                          {project.url && <div className="col-3 align-middle"><a href={project.url} className="btn btn-sm primary-bg-btn rounded-5" target="_blank" rel="noreferrer">Visit <i className="bi bi-arrow-up-right-circle-fill" /></a></div>}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="project-timeline-path" aria-hidden="true"><span /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {selectedProject && (
          <div
            className="project-modal-backdrop"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedProject(null);
            }}
          >
            <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
              <button
                type="button"
                className="project-modal-close"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                <i className="bi bi-x-lg" />
              </button>

              <div className="project-modal-gallery">
                <div className="project-modal-main-image">
                  <img
                    src={`/assets/images/projects/${selectedProject.images[activeImage]}`}
                    alt={`${selectedProject.title} preview ${activeImage + 1}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                {selectedProject.images.length > 1 && (
                  <div className="project-modal-thumbnails">
                    {selectedProject.images.map((image, index) => (
                      <button
                        type="button"
                        className={index === activeImage ? "active" : ""}
                        key={image}
                        aria-label={`Show preview ${index + 1}`}
                        onClick={() => setActiveImage(index)}
                      >
                        <img src={`/assets/images/projects/${image}`} alt="" loading="lazy" decoding="async" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="project-modal-details">
                <p className="project-modal-date">{selectedProject.date}</p>
                <h3 id="project-modal-title">{selectedProject.title}</h3>
                <p className="project-modal-description">{selectedProject.description}</p>
                <div className="project-modal-stack">
                  {selectedProject.stacks.map((stack) => <span key={stack}>{stack}</span>)}
                </div>
                <div className="project-modal-actions">
                  {selectedProject.url && (
                    <a href={selectedProject.url} className="btn primary-bg-btn" target="_blank" rel="noreferrer">
                      <i className="bi bi-box-arrow-up-right" /> Live Project
                    </a>
                  )}
                  {selectedProject.github && (
                    <a href={selectedProject.github} className="btn project-modal-github" target="_blank" rel="noreferrer">
                      <i className="bi bi-github" /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}

        <section id="contact">
          <div className="container">
            <h6 className="text-center"><span className="btn btn-sm theme-button theme-text">What's next!</span></h6>
            <h2 className="section-heading text-center">Get In Touch</h2>
            <p className="text-center muted-text mt-3 mb-4">Interested in working together? We should schedule a time to chat. I'll bring the coffee.</p>
            <div className="row justify-content-center" data-aos="fade-down">
              <div className="col-lg-8"><div className="contact-form">
                <form action="https://formspree.io/f/mjkneajd" method="POST">
                  <div className="row g-2">
                    <div className="col-md-6"><div className="form-group"><input type="text" className="form-control" name="name" placeholder="Name *" required /></div></div>
                    <div className="col-md-6"><div className="form-group"><input type="email" className="form-control" name="email" placeholder="Email *" required /></div></div>
                    <div className="col-md-12"><div className="form-group"><input type="text" className="form-control" name="subject" placeholder="Subject *" required /></div></div>
                    <div className="col-md-12"><div className="form-group"><textarea style={{ resize: "none" }} className="form-control" name="message" rows={5} placeholder="Your message *" required /></div></div>
                    <div className="col-md-12"><button type="submit" className="btn primary-bg-btn mt-2">Send Message <i className="bi bi-arrow-up-right" /></button></div>
                  </div>
                </form>
              </div></div>
            </div>
          </div>
        </section>
      </main>

      {showTop && <button className="btn" id="backToTopButton" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><i className="bi bi-arrow-up-square" /></button>}
    </>
  );
}
