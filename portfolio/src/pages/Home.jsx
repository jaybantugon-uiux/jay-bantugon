import { Link } from 'react-router-dom';
import { useState, useRef, useCallback } from 'react';
import '../styles/Home.css';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DesignsRUs from '../assets/DesignsRUs-Hero-Projects.webp';
import AttendSmart from '../assets/AttendSmart-Hero-Projects.webp';
import Candy from '../assets/Candy-Hero-Projects.webp';
import {
  fadeUp,
  fadeIn,
  slideLeft,
  slideRight,
  pageTransition,
  viewport,
} from '../animations';

/* ─── Download icon ─── */
const DownloadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

/* ─── Arrow icon ─── */
const ArrowIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

/* ─── Project image with cursor-following label ─── */
function ProjectMedia({ src, alt, to, isFirst }) {
  const [pos, setPos]         = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);

  const onMove = useCallback((e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  return (
    <Link to={to} className="project-media-link">
      <div
        ref={ref}
        className={`project-row-media${isFirst ? ' project-row-media--first' : ''}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={onMove}
      >
        <img src={src} alt={alt} loading="lazy" />

        <motion.div
          className="project-media-overlay"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        />

        <AnimatePresence>
          {hovered && (
            <motion.span
              className="project-media-label"
              style={{ left: pos.x, top: pos.y }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.18, ease: [0.25, 0.1, 0.25, 1] }}
            >
              View Case Study
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </Link>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">

        {/* Top meta row */}
        <motion.div
          className="hero-meta"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.05 }}
        >
          <span className="hero-meta-role">UI/UX Designer</span>
          <a href="mailto:jaylouisbantugon@gmail.com" className="hero-meta-email">
            jaylouisbantugon@gmail.com
          </a>
        </motion.div>

        {/* Wordmark */}
        <motion.h1
          className="hero-wordmark"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
        >
          PORTFOLIO
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
        >
          A good design starts by listening, not sketching
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.42 }}
        >
          <a href="#projects" className="btn-primary">
            View Case Studies
            <span className="btn-icon">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </a>
          <a
            href="/Bantugon_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <span className="btn-icon"><DownloadIcon /></span>
            Resume
          </a>
        </motion.div>

      </div>
    </section>
  );
}

/* ─── Projects ─── */
const PROJECTS = [
  {
    id: 'designs-rus',
    category: 'Web Projects',
    title: "Designs R' Us",
    desc: 'A project management platform for an interior design company focused on improving collaboration, task tracking, and client communication.',
    role: 'UI/UX Designer & Frontend Developer',
    timeline: '10 Months',
    deliverables: 'Functioning System',
    image: DesignsRUs,
    to: '/designs-rus',
    alt: "Designs R' Us project preview",
  },
  {
    id: 'attendsmart',
    category: 'Web Projects',
    title: 'AttendSmart',
    desc: 'An NFC-based attendance system for schools where students tap in, faculty get live dashboards, and the paper logbook finally retires.',
    role: 'UI/UX Designer',
    timeline: '1 Month',
    deliverables: 'UI Prototypes',
    image: AttendSmart,
    to: '/attendsmart',
    alt: 'AttendSmart project preview',
    alt2: true,
  },
];

const MOBILE_PROJECTS = [
  {
    id: 'candy',
    category: 'Mobile Projects',
    title: 'Candy',
    desc: 'A hotel discovery app focused on trust at the moment of booking. Real amenity photos, transparent pricing, and a room finder that filters by mood, not just star rating.',
    role: 'UI Designer',
    timeline: '3 Weeks',
    deliverables: 'UI Prototypes',
    image: Candy,
    to: '/candy',
    alt: 'Candy project preview',
  },
];

function ProjectRow({ project, index, categoryLabel }) {
  const isAlt = !!project.alt2;

  return (
    <motion.div
      className={`project-row${isAlt ? ' project-row--alt' : ''}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      <div className="project-row-copy">
        {categoryLabel && (
          <p className="project-category">{categoryLabel}</p>
        )}
        <h2 className="project-heading">{project.title}</h2>
        <p className="project-desc">{project.desc}</p>
        <div className="project-meta">
          <div className="project-meta-item">
            <span className="meta-label">Role</span>
            <span className="meta-value">{project.role}</span>
          </div>
          <div className="project-meta-item">
            <span className="meta-label">Timeline</span>
            <span className="meta-value">{project.timeline}</span>
          </div>
          <div className="project-meta-item">
            <span className="meta-label">Deliverables</span>
            <span className="meta-value">{project.deliverables}</span>
          </div>
        </div>
        <Link to={project.to} className="project-action">
          View Case Study <ArrowIcon />
        </Link>
      </div>

      <ProjectMedia
        src={project.image}
        alt={project.alt}
        to={project.to}
        isFirst={index === 0}
      />
    </motion.div>
  );
}

/* ─── About / Résumé ─── */
const SKILLS = [
  {
    label: 'Figma',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M8 2a4 4 0 0 0 0 8h4V2H8zm4 0v8h4a4 4 0 0 0 0-8h-4zm-4 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm4 0v4a4 4 0 0 0 8 0 4 4 0 0 0-8 0v-4h-4zm4-10h4a4 4 0 1 1 0 8h-4V2z" /></svg>,
  },
  {
    label: 'HTML5',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M4 2l1.5 17L12 21l6.5-2L20 2H4zm13.1 5H8.9l.2 2h7.8l-.6 6.5L12 17l-4.3-1.5-.3-3h2l.1 1.5 2.5.7 2.5-.7.3-3H7.4L7 7H17l.1 0z"/></svg>,
  },
  {
    label: 'CSS3',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M4 2l1.5 17L12 21l6.5-2L20 2H4zm13.1 5H8.9l.2 2h7.6l-.5 5.5L12 16l-4.2-1.5-.2-2.5H9.6l.1 1.3 2.3.6 2.3-.6.3-3H7.4L7 7H17l.1 0z"/></svg>,
  },
  {
    label: 'JavaScript',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h18v18H3V3zm14.7 14c-.3-.8-.8-1.1-1.7-1.1-.8 0-1.3.4-1.3 1 0 .7.5.9 1.4 1.3l.5.2c1.4.6 2.2 1.2 2.2 2.6 0 1.5-1.1 2.3-2.7 2.3-1.5 0-2.4-.7-2.9-1.7l1.3-.8c.3.6.7.9 1.5.9.7 0 1.1-.3 1.1-.9 0-.6-.4-.9-1.3-1.2l-.5-.2c-1.3-.5-2-1.2-2-2.6 0-1.4 1-2.3 2.6-2.3 1.1 0 1.9.4 2.5 1.4l-1.2.8zm-6.3.3c.2.5.4.8 1 .8.6 0 .9-.2.9-1v-5.5h1.5v5.5c0 1.7-.9 2.5-2.3 2.5-1.2 0-2-.6-2.4-1.5l1.3-.8z"/></svg>,
  },
  {
    label: 'ReactJs',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 10.11c1.03 0 1.87.84 1.87 1.89 0 1-.84 1.85-1.87 1.85-1.03 0-1.87-.85-1.87-1.85 0-1.05.84-1.89 1.87-1.89M7.37 20c.63.38 2.01-.2 3.6-1.7-.52-.59-1.03-1.23-1.51-1.9-.82-.08-1.63-.2-2.4-.36-.51 2.14-.32 3.61.31 3.96m.71-5.74l-.29-.51c-.11.29-.22.58-.29.86.27.06.57.11.88.16l-.3-.51m6.54-.76l-.81-1.5-.81 1.5.81 1.5.81-1.5m1.66 2.76c.31-.05.6-.1.88-.16-.07-.28-.18-.57-.29-.86l-.29.51-.3.51m-7.1 2.33c-.82.5-1.59.78-2.3.78-.58 0-1.08-.16-1.47-.39-1.17-.68-1.56-2.46-.95-4.75.16-.6.37-1.22.61-1.82C4.17 11.6 4 10.78 4 10c0-1.68 1-3.08 2.44-3.76C6.59 4.08 7.75 3 9.11 3c.48 0 .98.14 1.46.4.72.4 1.33.98 1.76 1.69.44-.71 1.04-1.29 1.76-1.69.48-.26.98-.4 1.46-.4 1.36 0 2.52 1.08 2.67 3.24C19 7.92 20 9.32 20 11c0 .78-.17 1.6-.82 2.5.24.6.45 1.22.61 1.82.61 2.29.22 4.07-.95 4.75-.39.23-.89.39-1.47.39-.71 0-1.48-.28-2.3-.78C14.4 20.59 13.22 21 12 21c-1.22 0-2.4-.41-3.32-1.41z"/></svg>,
  },
  {
    label: 'PHP',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h4c1.65 0 3 1.35 3 3s-1.35 3-3 3h-2v2zm0-4h2c.55 0 1-.45 1-1s-.45-1-1-1h-2v2zm7 4h-2v-2h-1v2h-2V8h4c1.1 0 2 .9 2 2v1c0 .55-.45 1-1 1 .55 0 1 .45 1 1v2c0 1.1-.9 2-2 2z"/></svg>,
  },
  {
    label: 'REST API',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>,
  },
  {
    label: 'Claude AI',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 8v4l3 3"/></svg>,
  },
  {
    label: 'Adobe Photoshop',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16v16H4V4zm4 4v8h1.5v-3H11c1.4 0 2.5-1.1 2.5-2.5S12.4 8 11 8H8zm1.5 1.5H11c.55 0 1 .45 1 1s-.45 1-1 1H9.5v-2zm5 .5h1.5c.55 0 1 .45 1 1 0 .28-.11.53-.29.71l-1 1c.47.21.79.69.79 1.29 0 .83-.67 1.5-1.5 1.5H14V14h1.5c0 0 0-1 0-1h-1V12h1v-1h-1.5V10z"/></svg>,
  },
  {
    label: 'Canva',
    icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l7 4.5-7 4.5z"/></svg>,
  },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="content-wrap">
        <div className="about-grid">

          {/* Left column */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <h2 className="about-heading">About Me</h2>
            <p className="about-bio">
              Hi, I'm a UI/UX designer and frontend developer based in the Philippines.
              I focus on turning messy workflows into calm, useable systems — spending
              more time in user interviews than in Figma before a single frame is drawn.
              Currently open for work.
            </p>

            <p className="skills-heading">Skills</p>
            <div className="skills-chips">
              {SKILLS.map(({ label, icon }) => (
                <span key={label} className="skill-chip">
                  {icon}
                  {label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right column — résumé panel */}
          <motion.div
            className="resume-panel"
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {/* Experience */}
            <div className="resume-block">
              <p className="resume-block-label">Experience</p>
              <div className="resume-entry">
                <div className="resume-entry-header">
                  <h4 className="resume-entry-name">Alkhair Philippines</h4>
                  <span className="resume-entry-date">Jan 2026 – Apr 2026</span>
                </div>
                <p className="resume-entry-sub">UI/UX Designer</p>
                <p className="resume-entry-desc">
                  Designed and prototyped a responsive landing page in Figma with the
                  Digital Marketing team, using competitor research and brand guidelines
                  to shape the layout, and weekly feedback sessions to cut development
                  revisions.
                </p>
              </div>
            </div>

            <div className="resume-divider" />

            {/* Education */}
            <div className="resume-block">
              <p className="resume-block-label">Education</p>
              <div className="resume-entry">
                <div className="resume-entry-header">
                  <h4 className="resume-entry-name">Pamantasan ng Cabuyao</h4>
                  <span className="resume-entry-date">Aug 2022 – June 2026</span>
                </div>
                <p className="resume-entry-sub">Bachelor of Science in Information Technology</p>
              </div>
            </div>

            <div className="resume-divider" />

            {/* Certifications */}
            <div className="resume-block">
              <p className="resume-block-label">Certifications</p>
              <ul className="resume-cert-list">
                <li className="resume-cert-item">
                  <span className="resume-cert-name">JavaScript Essentials 1 &amp; 2</span>
                  <span className="resume-cert-issuer-date">Cisco NetAcad · May 2026</span>
                </li>
                <li className="resume-cert-item">
                  <span className="resume-cert-name">Google Analytics</span>
                  <span className="resume-cert-issuer-date">Google · Apr 2026</span>
                </li>
                <li className="resume-cert-item">
                  <span className="resume-cert-name">Developing Designs for User Experience</span>
                  <span className="resume-cert-issuer-date">TESDA · Aug 2026</span>
                </li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* ─── Page ─── */
function Home() {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >
      <Navbar />

      <Hero />

      {/* Projects */}
      <div id="projects" className="projects-section">
        <div className="content-wrap">

          {/* Web Projects label */}
          <motion.div
            className="section-label"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <span className="section-label-text">Web Projects</span>
            <div className="section-label-line" />
          </motion.div>

          {PROJECTS.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}

          {/* Mobile Projects label */}
          <motion.div
            className="section-label"
            style={{ marginTop: 'var(--space-80)' }}
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <span className="section-label-text">Mobile Projects</span>
            <div className="section-label-line" />
          </motion.div>

          {MOBILE_PROJECTS.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}

        </div>
      </div>

      <About />

      <Footer />
    </motion.div>
  );
}

export default Home;
