'use client';

import { useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Stars } from '@react-three/drei';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, MapPin, GraduationCap, Code2, BrainCircuit, Database, ExternalLink, Sparkles, BriefcaseBusiness, Award, Layers3 } from 'lucide-react';
import type { Mesh } from 'three';
import { useRef } from 'react';

const RESUME = 'https://drive.google.com/file/d/1oaY1Cbi-sltSEkzheP9btcSyU0SK3EYo/view?usp=sharing';
const GITHUB = 'https://github.com/krushna127';
const LINKEDIN = 'https://www.linkedin.com/in/krushna-bhutare-9b52a22a2';
const EMAIL = 'krushnabhutare2021@gmail.com';

const nav = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];
const skills = [
  { title: 'Programming', icon: Code2, items: ['Python', 'SQL', 'C++', 'Java'] },
  { title: 'Libraries & ML', icon: BrainCircuit, items: ['Pandas', 'NumPy', 'Seaborn', 'Scikit-learn', 'TensorFlow'] },
  { title: 'Tools', icon: Database, items: ['Jupyter Notebook', 'Git', 'Power BI', 'Excel', 'Tableau', 'FastAPI'] },
  { title: 'Core Concepts', icon: Layers3, items: ['Data Preprocessing', 'Exploratory Data Analysis', 'Machine Learning', 'API Development'] }
];
const projects = [
  { n: '01', title: 'Diwali Sales Data Analysis', type: 'DATA ANALYSIS', desc: 'Explored customer purchasing behaviour through data cleaning, exploratory analysis and visualisations to understand sales trends.', stack: ['Python', 'Pandas', 'NumPy', 'EDA'], accent: 'violet' },
  { n: '02', title: 'Car Price Prediction', type: 'MACHINE LEARNING', desc: 'Built a regression-based model to estimate car prices, applying data preprocessing, feature engineering and model evaluation.', stack: ['Python', 'Scikit-learn', 'Pandas', 'Regression'], accent: 'cyan' },
  { n: '03', title: 'Graphical Password System', type: 'BACKEND DEVELOPMENT · PBL', desc: 'Implemented pixel-coordinate-based image password authentication with FastAPI REST endpoints and frontend-to-backend integration.', stack: ['Python', 'FastAPI', 'REST API', 'HTML / CSS / JS'], accent: 'pink' }
];

function Orb() {
  const mesh = useRef<Mesh>(null!);
  useFrame((state, delta) => { if (mesh.current) { mesh.current.rotation.y += delta * 0.12; mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.12; } });
  return <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.5}>
    <Sphere ref={mesh} args={[1.25, 96, 96]} scale={1.05}>
      <MeshDistortMaterial color="#7652e8" roughness={0.18} metalness={0.72} distort={0.34} speed={1.6} emissive="#28105e" emissiveIntensity={0.55} />
    </Sphere>
    <Torus args={[1.72, 0.012, 16, 180]} rotation={[1.15, 0.25, 0.2]}><meshBasicMaterial color="#46d9ee" transparent opacity={0.72} /></Torus>
    <Torus args={[1.95, 0.006, 12, 180]} rotation={[0.4, 1.1, 0.7]}><meshBasicMaterial color="#a78bfa" transparent opacity={0.5} /></Torus>
  </Float>;
}
function Scene() { return <Canvas camera={{ position: [0, 0, 5.2], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}><ambientLight intensity={1.1} /><pointLight position={[4, 3, 4]} intensity={30} color="#9b7aff" /><pointLight position={[-4, -2, 2]} intensity={18} color="#25d8e8" /><Stars radius={40} depth={24} count={650} factor={2} saturation={0} fade speed={0.35} /><Orb /></Canvas>; }

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Home');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const submit = (e: React.FormEvent) => { e.preventDefault(); const subject = encodeURIComponent(`Portfolio contact from ${form.name}`); const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`); window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`; };
  const year = useMemo(() => new Date().getFullYear(), []);
  const go = (id: string) => { setActive(id); setMenuOpen(false); document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' }); };

  return <main>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar"><a className="brand" href="#home" onClick={() => setActive('Home')}><span className="brand-mark">K<span>B</span></span><span>KRUSHNA<span className="brand-muted">.DEV</span></span></a>
      <nav className="desktop-nav">{nav.map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => go(item)}>{item}</button>)}</nav>
      <a className="nav-resume" href={RESUME} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14}/></a>
      <button className="mobile-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    {menuOpen && <div className="mobile-menu">{nav.map(item => <button key={item} onClick={() => go(item)}>{item}<ArrowUpRight size={16}/></button>)}<a href={RESUME} target="_blank" rel="noreferrer">View Resume <Download size={16}/></a></div>}

    <section className="hero section-wrap" id="home">
      <div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> OPEN TO LEARNING & OPPORTUNITIES</div>
        <p className="hero-kicker">HELLO, WORLD. I&apos;M</p><h1>Krushna<br/><span className="gradient-text">Bhutare.</span></h1>
        <div className="role-line"><span className="role-bar"/> Aspiring Data Scientist <span className="role-separator">/</span> ML Developer</div>
        <p className="hero-description">I turn data into insights and ideas into intelligent solutions. Exploring the intersection of machine learning, analytics and backend development.</p>
        <div className="hero-actions"><button className="button-primary" onClick={() => go('Projects')}>Explore my work <ArrowUpRight size={17}/></button><a className="button-ghost" href={RESUME} target="_blank" rel="noreferrer"><Download size={16}/> View resume</a></div>
        <div className="hero-socials"><a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={`mailto:${EMAIL}`} aria-label="Email"><Mail/></a><span className="social-line"/><span className="location"><MapPin size={13}/> Pune, India</span></div>
      </div>
      <div className="hero-visual"><div className="visual-label label-top"><span>CREATIVE COMPUTING</span><span>01 / 06</span></div><div className="orb-wrap"><Scene/><div className="orb-caption"><span className="caption-pulse"/> CURIOUS BY DESIGN</div></div><div className="visual-label label-bottom"><span>DATA · LOGIC · CREATIVITY</span><span>EST. 2026</span></div><div className="hero-index">KB <span>—</span> PORTFOLIO</div></div>
      <button className="scroll-cue" onClick={() => go('About')}><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></button>
    </section>

    <section className="section-wrap content-section" id="about"><Reveal><div className="section-heading"><span className="section-number">01 / ABOUT</span><h2>A little about <span className="gradient-text">me.</span></h2></div></Reveal>
      <div className="about-grid"><Reveal className="about-main"><p className="large-copy">Curious mind. <span className="muted">Analytical thinking.</span><br/>Building with purpose.</p><p>I&apos;m Krushna Sanjay Bhutare, a Computer Engineering student at MES Wadia College of Engineering, Pune, affiliated with Savitribai Phule Pune University.</p><p>I&apos;m passionate about Data Science, Machine Learning and Python development. I enjoy transforming raw data into meaningful insights and building practical solutions with technology. I&apos;m also exploring advanced AI concepts such as Large Language Models and retrieval-based systems.</p><a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">More about my journey <ArrowUpRight size={16}/></a></Reveal>
        <Reveal className="about-side" delay={0.12}><div className="info-card"><span className="info-icon"><GraduationCap/></span><div><small>EDUCATION</small><strong>B.E. Computer Engineering</strong><span>SPPU · 2023 — 2027</span></div></div><div className="info-card"><span className="info-icon"><MapPin/></span><div><small>BASED IN</small><strong>Pune, Maharashtra</strong><span>India</span></div></div><div className="info-card"><span className="info-icon"><BrainCircuit/></span><div><small>FOCUS AREAS</small><strong>Data Science & AI</strong><span>Machine Learning · Analytics</span></div></div></Reveal></div>
    </section>

    <section className="section-wrap content-section" id="skills"><Reveal><div className="section-heading"><span className="section-number">02 / TOOLKIT</span><h2>Things I work <span className="gradient-text">with.</span></h2><p className="section-intro">A growing toolkit for turning data, algorithms and ideas into useful outcomes.</p></div></Reveal><div className="skills-grid">{skills.map((group, i) => { const Icon = group.icon; return <Reveal key={group.title} delay={i * 0.08}><article className="skill-card"><div className="skill-card-head"><span className="skill-icon"><Icon size={19}/></span><span className="skill-count">0{i + 1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(skill => <span key={skill}>{skill}</span>)}</div></article></Reveal>; })}</div></section>

    <section className="section-wrap content-section" id="experience"><Reveal><div className="section-heading"><span className="section-number">03 / EXPERIENCE</span><h2>Where I&apos;ve <span className="gradient-text">grown.</span></h2></div></Reveal><Reveal><div className="experience-card"><div className="experience-marker"><BriefcaseBusiness size={20}/></div><div className="experience-content"><div className="experience-top"><div><span className="tag-label">INTERNSHIP</span><h3>Data Science Intern</h3><p className="company">Krutanic</p></div><span className="date-pill">JAN 2026 — MAR 2026</span></div><p className="experience-summary">Worked with structured datasets and Python-based data workflows, building practical foundations in analysis and machine learning.</p><ul><li>Performed data preprocessing and exploratory data analysis on structured datasets.</li><li>Used Pandas and NumPy for data handling and analysis.</li><li>Assisted in applying machine learning concepts during training tasks.</li><li>Collaborated on project tasks and followed clean code organisation practices.</li></ul></div></div></Reveal></section>

    <section className="section-wrap content-section" id="projects"><Reveal><div className="section-heading project-heading"><div><span className="section-number">04 / SELECTED WORK</span><h2>Ideas into <span className="gradient-text">projects.</span></h2></div><a className="text-link" href={GITHUB} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={16}/></a></div></Reveal><div className="projects-grid">{projects.map((project, i) => <Reveal key={project.n} delay={i * 0.1}><article className={`project-card ${project.accent}`}><div className="project-top"><span className="project-number">/{project.n}</span><span className="project-type">{project.type}</span><span className="project-art"><Sparkles size={22}/></span></div><div className="project-body"><h3>{project.title}</h3><p>{project.desc}</p><div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div><a href={GITHUB} target="_blank" rel="noreferrer" className="project-link">Explore on GitHub <ArrowUpRight size={16}/></a></div></article></Reveal>)}</div><p className="project-note">Project links currently lead to my GitHub profile. Individual repository links can be added when available.</p></section>

    <section className="section-wrap content-section" id="education"><Reveal><div className="section-heading"><span className="section-number">05 / EDUCATION & LEARNING</span><h2>The learning <span className="gradient-text">curve.</span></h2></div></Reveal><div className="education-grid"><Reveal><article className="education-card"><span className="edu-icon"><GraduationCap/></span><span className="tag-label">2023 — 2027</span><h3>Bachelor of Engineering</h3><p className="edu-course">Computer Engineering</p><p>MES Wadia College of Engineering, Pune</p><small>Savitribai Phule Pune University (SPPU)</small></article></Reveal><Reveal delay={0.1}><article className="education-card"><span className="edu-icon"><Award/></span><span className="tag-label">CERTIFICATIONS</span><h3>Continuous learning.</h3><div className="cert-list"><div><strong>Data Science Professional Certificate</strong><span>Coursera · In Progress</span></div><div><strong>Data Science Methodology</strong><span>IBM / Coursera · Mar 2026</span></div><div><strong>BCG Data Science Job Simulation</strong><span>Forage · Aug 2025</span></div></div></article></Reveal></div></section>

    <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><Reveal><span className="section-number">06 / GET IN TOUCH</span><h2>Have an idea?<br/><span className="gradient-text">Let&apos;s connect.</span></h2><p>I&apos;m always interested in connecting with curious people, developers and teams working on meaningful technology.</p><div className="contact-direct"><a href={`mailto:${EMAIL}`}><Mail size={17}/>{EMAIL}<ArrowUpRight size={15}/></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17}/>LinkedIn<ArrowUpRight size={15}/></a><a href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/>GitHub<ArrowUpRight size={15}/></a></div></Reveal><Reveal delay={0.12}><form className="contact-form" onSubmit={submit}><div className="form-heading"><span>DROP A MESSAGE</span><span className="form-spark">✳</span></div><label>Your name<input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="What should I call you?"/></label><label>Your email<input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@example.com"/></label><label>Your message<textarea required rows={4} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Tell me what you have in mind..."/></label><button className="button-primary form-submit" type="submit">Compose email <ArrowUpRight size={17}/></button><small>This opens your email app with the message pre-filled. No data is stored on this website.</small></form></Reveal></div></section>

    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">K<span>B</span></span><span>KRUSHNA<span className="brand-muted">.DEV</span></span></a><span className="footer-copy">© {year} Krushna Bhutare. Built with curiosity.</span><a className="back-top" href="#home">BACK TO TOP ↑</a></footer>
  </main>;
}
