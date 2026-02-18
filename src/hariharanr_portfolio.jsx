import { useState, useEffect, useRef } from "react";

const GITHUB_URL = "https://github.com/9488550334";
const LINKEDIN_URL = "https://www.linkedin.com/in/hari-haran-2105a236a";
const EMAIL = "itshariharan10@gmail.com";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --black: #0a0a0a;
    --white: #f5f5f0;
    --gray: #888;
    --light-gray: #e0e0d8;
    --accent: #1a1a1a;
    --border: rgba(0,0,0,0.12);
  }

  body {
    font-family: 'DM Mono', monospace;
    background: var(--white);
    color: var(--black);
    overflow-x: hidden;
    cursor: none;
  }

  .cursor {
    position: fixed;
    width: 12px;
    height: 12px;
    background: var(--black);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.15s ease, width 0.2s ease, height 0.2s ease;
    transform: translate(-50%, -50%);
  }

  .cursor.hover {
    width: 40px;
    height: 40px;
    background: transparent;
    border: 2px solid var(--black);
    mix-blend-mode: normal;
  }

  .cursor-ring {
    position: fixed;
    width: 36px;
    height: 36px;
    border: 1px solid rgba(0,0,0,0.3);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    transform: translate(-50%, -50%);
  }

  /* NAV */
  nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem 4rem;
    background: rgba(245,245,240,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }

  .nav-logo {
    font-family: 'DM Serif Display', serif;
    font-size: 1.4rem;
    letter-spacing: -0.02em;
  }

  .nav-links {
    display: flex;
    gap: 2.5rem;
    list-style: none;
  }

  .nav-links a {
    text-decoration: none;
    color: var(--black);
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    opacity: 0.6;
    transition: opacity 0.2s;
  }

  .nav-links a:hover { opacity: 1; }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    position: relative;
    overflow: hidden;
  }

  .hero-left {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 8rem 4rem 6rem;
    position: relative;
  }

  .hero-eyebrow {
    font-size: 0.7rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    opacity: 0.4;
    margin-bottom: 1.5rem;
  }

  .hero-name {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(4rem, 8vw, 7rem);
    line-height: 0.92;
    letter-spacing: -0.03em;
    margin-bottom: 2rem;
  }

  .hero-name em {
    font-style: italic;
    opacity: 0.4;
  }

  .hero-desc {
    font-size: 0.85rem;
    line-height: 1.8;
    opacity: 0.55;
    max-width: 32ch;
    margin-bottom: 3rem;
  }

  .hero-cta {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  .btn-primary {
    background: var(--black);
    color: var(--white);
    border: none;
    padding: 0.9rem 2.2rem;
    font-family: 'DM Mono', monospace;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: none;
    transition: transform 0.2s, background 0.2s;
    text-decoration: none;
    display: inline-block;
  }

  .btn-primary:hover { transform: translateY(-2px); }

  .btn-outline {
    background: transparent;
    color: var(--black);
    border: 1px solid var(--black);
    padding: 0.9rem 2.2rem;
    font-family: 'DM Mono', monospace;
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: none;
    transition: transform 0.2s, background 0.2s, color 0.2s;
    text-decoration: none;
    display: inline-block;
  }

  .btn-outline:hover {
    background: var(--black);
    color: var(--white);
    transform: translateY(-2px);
  }

  .hero-right {
    position: relative;
    background: var(--black);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .hero-pattern {
    position: absolute;
    inset: 0;
    opacity: 0.05;
    background-image: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 40px,
      white 40px,
      white 41px
    ),
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 40px,
      white 40px,
      white 41px
    );
  }

  .hero-avatar {
    width: 220px;
    height: 220px;
    border-radius: 50%;
    background: linear-gradient(135deg, #2a2a2a, #1a1a1a);
    border: 3px solid rgba(255,255,255,0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 1;
    overflow: hidden;
  }

  .hero-avatar-initials {
    font-family: 'DM Serif Display', serif;
    font-size: 5rem;
    color: rgba(255,255,255,0.15);
    user-select: none;
  }

  .hero-social {
    position: absolute;
    bottom: 3rem;
    right: 3rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .social-icon-btn {
    width: 44px;
    height: 44px;
    border: 1px solid rgba(255,255,255,0.15);
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: none;
    transition: all 0.2s;
    color: rgba(255,255,255,0.5);
    text-decoration: none;
  }

  .social-icon-btn:hover {
    background: white;
    color: black;
    border-color: white;
    transform: scale(1.1);
  }

  .hero-scroll {
    position: absolute;
    bottom: 3rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    opacity: 0.3;
  }

  .scroll-line {
    width: 1px;
    height: 60px;
    background: var(--black);
    animation: scrollAnim 2s ease-in-out infinite;
  }

  @keyframes scrollAnim {
    0%, 100% { transform: scaleY(0); transform-origin: top; }
    50% { transform: scaleY(1); transform-origin: top; }
  }

  /* SECTION COMMON */
  section {
    padding: 8rem 4rem;
    position: relative;
  }

  .section-label {
    font-size: 0.65rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    opacity: 0.35;
    margin-bottom: 1rem;
  }

  .section-title {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(2.5rem, 5vw, 4rem);
    letter-spacing: -0.02em;
    line-height: 1;
    margin-bottom: 4rem;
  }

  /* ABOUT */
  .about {
    background: var(--black);
    color: var(--white);
  }

  .about .section-label { opacity: 0.3; }

  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6rem;
    align-items: start;
  }

  .about-text {
    font-size: 1rem;
    line-height: 2;
    opacity: 0.65;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px;
  }

  .stat-card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.06);
    padding: 2rem;
    transition: background 0.2s;
  }

  .stat-card:hover { background: rgba(255,255,255,0.08); }

  .stat-number {
    font-family: 'DM Serif Display', serif;
    font-size: 3rem;
    line-height: 1;
    margin-bottom: 0.5rem;
  }

  .stat-label {
    font-size: 0.7rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    opacity: 0.4;
  }

  /* SKILLS */
  .skills {
    background: var(--white);
  }

  .skills-list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--border);
    border: 1px solid var(--border);
  }

  .skill-item {
    background: var(--white);
    padding: 2rem 2.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: background 0.2s;
    cursor: default;
    position: relative;
    overflow: hidden;
  }

  .skill-item::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 0;
    background: var(--black);
    transition: width 0.3s cubic-bezier(0.23, 1, 0.32, 1);
    z-index: 0;
  }

  .skill-item:hover::before { width: 100%; }

  .skill-item:hover .skill-name,
  .skill-item:hover .skill-tag { color: var(--white); }

  .skill-name {
    font-size: 0.85rem;
    letter-spacing: 0.05em;
    position: relative;
    z-index: 1;
    transition: color 0.3s;
  }

  .skill-tag {
    font-size: 0.65rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    opacity: 0.35;
    position: relative;
    z-index: 1;
    transition: color 0.3s;
  }

  /* EXPERIENCE */
  .experience {
    background: var(--light-gray);
  }

  .exp-list {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .exp-card {
    background: var(--white);
    padding: 3rem;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 2rem;
    align-items: start;
    border-left: 3px solid transparent;
    transition: border-color 0.2s, transform 0.2s;
  }

  .exp-card:hover {
    border-color: var(--black);
    transform: translateX(4px);
  }

  .exp-company {
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    opacity: 0.4;
    margin-bottom: 0.75rem;
  }

  .exp-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.5rem;
    letter-spacing: -0.01em;
    margin-bottom: 0.75rem;
  }

  .exp-duration {
    font-size: 0.7rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    opacity: 0.35;
    white-space: nowrap;
  }

  /* CONTACT / MESSAGE */
  .contact {
    background: var(--black);
    color: var(--white);
  }

  .contact-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8rem;
    align-items: start;
  }

  .contact-info-items {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    margin-top: 2rem;
  }

  .contact-info-item {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    text-decoration: none;
    color: var(--white);
    padding: 1.25rem 1.5rem;
    border: 1px solid rgba(255,255,255,0.06);
    transition: all 0.25s;
    cursor: none;
  }

  .contact-info-item:hover {
    border-color: rgba(255,255,255,0.3);
    background: rgba(255,255,255,0.04);
    transform: translateX(6px);
  }

  .contact-info-icon {
    width: 40px;
    height: 40px;
    background: rgba(255,255,255,0.06);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: background 0.25s;
  }

  .contact-info-item:hover .contact-info-icon {
    background: white;
    color: black;
  }

  .contact-info-text {
    flex: 1;
  }

  .contact-info-label {
    font-size: 0.65rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    opacity: 0.35;
    margin-bottom: 0.25rem;
  }

  .contact-info-value {
    font-size: 0.85rem;
    opacity: 0.8;
  }

  /* MESSAGE FORM */
  .msg-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .msg-form-title {
    font-family: 'DM Serif Display', serif;
    font-size: 2rem;
    letter-spacing: -0.02em;
    margin-bottom: 0.5rem;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .form-label {
    font-size: 0.65rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    opacity: 0.4;
  }

  .form-input, .form-textarea {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.1);
    color: var(--white);
    padding: 1rem 1.25rem;
    font-family: 'DM Mono', monospace;
    font-size: 0.85rem;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
    resize: none;
    cursor: none;
  }

  .form-input::placeholder, .form-textarea::placeholder {
    opacity: 0.2;
  }

  .form-input:focus, .form-textarea:focus {
    border-color: rgba(255,255,255,0.4);
    background: rgba(255,255,255,0.07);
  }

  .form-textarea { min-height: 130px; }

  .form-submit {
    background: var(--white);
    color: var(--black);
    border: none;
    padding: 1.1rem 2.5rem;
    font-family: 'DM Mono', monospace;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: none;
    transition: all 0.2s;
    align-self: flex-start;
  }

  .form-submit:hover {
    background: rgba(255,255,255,0.85);
    transform: translateY(-2px);
  }

  .form-submit.sending {
    opacity: 0.6;
  }

  .form-success {
    font-size: 0.8rem;
    opacity: 0.6;
    letter-spacing: 0.05em;
    padding: 0.75rem 0;
  }

  /* FOOTER */
  footer {
    background: var(--black);
    color: var(--white);
    border-top: 1px solid rgba(255,255,255,0.06);
    padding: 2rem 4rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  footer span {
    font-size: 0.7rem;
    letter-spacing: 0.08em;
    opacity: 0.3;
  }

  /* ANIMATIONS */
  .fade-up {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }

  .fade-up.visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (max-width: 900px) {
    nav { padding: 1.25rem 2rem; }
    .hero { grid-template-columns: 1fr; }
    .hero-left { padding: 8rem 2rem 4rem; }
    .hero-right { min-height: 40vh; }
    .about-grid, .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
    .skills-list { grid-template-columns: 1fr 1fr; }
    section { padding: 5rem 2rem; }
    footer { padding: 2rem; flex-direction: column; gap: 0.5rem; text-align: center; }
  }
`;

// Icons
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const skills = [
  { name: "Machine Learning", tag: "AI" },
  { name: "Python", tag: "Language" },
  { name: "Scikit-Learn", tag: "Library" },
  { name: "Pandas", tag: "Data" },
  { name: "Data Analytics", tag: "Analysis" },
  { name: "Artificial Intelligence", tag: "AI" },
  { name: "NumPy", tag: "Computing" },
  { name: "Data Science", tag: "Science" },
  { name: "Deep Learning", tag: "AI" },
];

export default function Portfolio() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [ring, setRing] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("idle");
  const sectionsRef = useRef([]);

  // Custom cursor
  useEffect(() => {
    const moveCursor = (e) => {
      setCursor({ x: e.clientX, y: e.clientY });
      setTimeout(() => setRing({ x: e.clientX, y: e.clientY }), 80);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll("a, button, .skill-item, .exp-card, .contact-info-item");
    const on = () => setHovering(true);
    const off = () => setHovering(false);
    els.forEach(el => { el.addEventListener("mouseenter", on); el.addEventListener("mouseleave", off); });
    return () => els.forEach(el => { el.removeEventListener("mouseenter", on); el.removeEventListener("mouseleave", off); });
  });

  // Scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => {
      setFormStatus("sent");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setFormStatus("idle"), 4000);
    }, 1500);
  };

  return (
    <>
      <style>{style}</style>
      <div className={`cursor${hovering ? " hover" : ""}`} style={{ left: cursor.x, top: cursor.y }} />
      <div className="cursor-ring" style={{ left: ring.x, top: ring.y }} />

      {/* NAV */}
      <nav>
        <div className="nav-logo">HH.</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-left">
          <p className="hero-eyebrow">AI & Data Science Student</p>
          <h1 className="hero-name">
            Hari<br />
            <em>Haran</em>
          </h1>
          <p className="hero-desc">
            Building intelligent systems at the intersection of machine learning and data science. Currently pursuing B.Tech in AI & DS at Karunya Institute.
          </p>
          <div className="hero-cta">
            <a href="#contact" className="btn-primary">Drop a Message</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">LinkedIn ↗</a>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-pattern" />
          <div className="hero-avatar">
            <span className="hero-avatar-initials">HH</span>
          </div>
          <div className="hero-social">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="https://github.com/9488550334" target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="GitHub">
              <GitHubIcon />
            </a>
            <a href={`mailto:${EMAIL}`} className="social-icon-btn" title="Email">
              <MailIcon />
            </a>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line" />
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="fade-up">
          <p className="section-label">About</p>
          <h2 className="section-title">Who I Am</h2>
        </div>
        <div className="about-grid">
          <p className="about-text fade-up">
            I'm Hari Haran, an AI & Data Science student at Karunya Institute of Technology and Sciences (2024–2028). I'm passionate about creating data-driven solutions and building intelligent systems that solve real-world problems. During my internship at NoviTech R&D, I worked across data analytics, artificial intelligence, and machine learning — gaining hands-on experience with modern AI workflows.
          </p>
          <div className="stats-grid fade-up">
            <div className="stat-card">
              <div className="stat-number">2024</div>
              <div className="stat-label">Started B.Tech</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">3+</div>
              <div className="stat-label">Internship Roles</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">AI</div>
              <div className="stat-label">Primary Domain</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">∞</div>
              <div className="stat-label">Curiosity</div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills" id="skills">
        <div className="fade-up">
          <p className="section-label">Expertise</p>
          <h2 className="section-title">Skills</h2>
        </div>
        <div className="skills-list fade-up">
          {skills.map((s) => (
            <div className="skill-item" key={s.name}>
              <span className="skill-name">{s.name}</span>
              <span className="skill-tag">{s.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="experience" id="experience">
        <div className="fade-up">
          <p className="section-label">Work</p>
          <h2 className="section-title">Experience</h2>
        </div>
        <div className="exp-list">
          {[
            { title: "Data Analytics Intern", company: "NoviTech R&D Pvt Ltd", duration: "Jun – Jul 2025 · 2 months" },
            { title: "Artificial Intelligence Intern", company: "NoviTech R&D Pvt Ltd", duration: "Jun – Jul 2025 · 2 months" },
            { title: "Machine Learning Intern", company: "NoviTech R&D Pvt Ltd", duration: "Jun – Jul 2025 · 2 months" },
          ].map((e, i) => (
            <div className="exp-card fade-up" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div>
                <p className="exp-company">{e.company}</p>
                <h3 className="exp-title">{e.title}</h3>
              </div>
              <span className="exp-duration">{e.duration}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="contact-grid">
          <div>
            <div className="fade-up">
              <p className="section-label">Contact</p>
              <h2 className="section-title">Let's Connect</h2>
            </div>
            <div className="contact-info-items fade-up">
              <a href={`mailto:${EMAIL}`} className="contact-info-item">
                <div className="contact-info-icon"><MailIcon /></div>
                <div className="contact-info-text">
                  <div className="contact-info-label">Email</div>
                  <div className="contact-info-value">{EMAIL}</div>
                </div>
                <ArrowIcon />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="contact-info-item">
                <div className="contact-info-icon"><LinkedInIcon /></div>
                <div className="contact-info-text">
                  <div className="contact-info-label">LinkedIn</div>
                  <div className="contact-info-value">hari-haran-2105a236a</div>
                </div>
                <ArrowIcon />
              </a>
              <a href="https://github.com/9488550334" target="_blank" rel="noopener noreferrer" className="contact-info-item">
                <div className="contact-info-icon"><GitHubIcon /></div>
                <div className="contact-info-text">
                  <div className="contact-info-label">GitHub</div>
                  <div className="contact-info-value">github.com/9488550334</div>
                </div>
                <ArrowIcon />
              </a>
            </div>
          </div>

          {/* MESSAGE FORM */}
          <div className="fade-up">
            <form className="msg-form" onSubmit={handleSubmit}>
              <h3 className="msg-form-title">Drop me a message</h3>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Jane Doe"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Your Email</label>
                <input
                  className="form-input"
                  type="email"
                  placeholder="jane@example.com"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  className="form-textarea"
                  placeholder="Hello Hari, I'd love to connect..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>
              {formStatus === "sent" ? (
                <p className="form-success">✓ Message sent! I'll get back to you soon.</p>
              ) : (
                <button type="submit" className={`form-submit${formStatus === "sending" ? " sending" : ""}`}>
                  {formStatus === "sending" ? "Sending..." : "Send Message →"}
                </button>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer>
        <span>© 2025 Hari Haran. All rights reserved.</span>
        <span>AI & DS · Karunya Institute</span>
      </footer>
    </>
  );
}
