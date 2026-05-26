import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Phone, Github, Linkedin, Menu, X, ArrowUpRight,
  CheckCircle, Award, ExternalLink, MapPin, Sparkles, Instagram,
} from 'lucide-react';
import React, { useEffect, useState, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import {
  profile, navItems, skillCategories, certificates,
  experience, projects, achievements, education,
} from './data/portfolio.js';
import { db } from './firebase.js';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import MacbookExperience from './MacbookExperience.jsx';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const popIn = {
  hidden: { opacity: 0, scale: 0.9, y: 26 },
  visible: { opacity: 1, scale: 1, y: 0 },
};

function useActiveSection() {
  const [active, setActive] = useState('about');

  useEffect(() => {
    const ids = ['about', 'skills', 'experience', 'projects', 'achievements', 'contact'];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    }, { threshold: 0.35 });

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return active;
}

function SketchBackdrop() {
  return (
    <div className="sketch-backdrop" aria-hidden="true">
      <span className="blob blob-a" />
      <span className="blob blob-b" />
      <span className="blob blob-c" />
      <span className="doodle-squiggle doodle-a" />
      <span className="doodle-squiggle doodle-b" />
      <span className="doodle-star doodle-star-a" />
      <span className="doodle-star doodle-star-b" />
      <span className="doodle-loop doodle-loop-a" />
      <span className="doodle-loop doodle-loop-b" />
    </div>
  );
}

function SketchIntro({ onStart }) {
  const [fading, setFading] = useState(false);

  const handleOpen = (sectionId) => {
    setFading(true);
    setTimeout(() => onStart(sectionId), 600);
  };

  return (
    <AnimatePresence>
      {!fading && (
        <motion.div
          className="sketch-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="intro-sheet"
            initial={{ opacity: 0, scale: 0.96, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: -1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.5 }}
          >
            <span className="paper-tape tape-left" />
            <span className="paper-tape tape-right" />
            <p className="eyebrow">fresh sketchbook / portfolio board</p>
            <h1 className="intro-title">
              <span>{profile.shortName || 'Vedaant'}</span>
              <br />
              Portfolio
            </h1>
            <p className="intro-copy">
              A colorful board of work, notes, experiments, and things I am building.
            </p>
            <div className="intro-actions">
              <button type="button" onClick={() => handleOpen('about')}>Open sketchbook</button>
              <button type="button" onClick={() => handleOpen('projects')}>View projects</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DoodleDivider({ flip = false }) {
  return (
    <div className={`doodle-divider ${flip ? 'flip' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 560 84">
        <path
          d="M20 48 C76 10 132 74 187 38 S304 16 356 46 450 72 500 34 526 25 540 42"
          className="divider-line"
        />
        <circle cx="187" cy="38" r="5" />
        <circle cx="356" cy="46" r="5" />
        <circle cx="500" cy="34" r="5" />
      </svg>
    </div>
  );
}

function Navbar({ onOpenResume }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? 'scrolled' : ''}`}>
      <a className="nav-logo" href="#about" aria-label="Home">
        V<span>.</span>
      </a>
      <nav className="nav-links" aria-label="Primary">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </nav>
      <a className="nav-cta" href="#" onClick={(e) => { e.preventDefault(); onOpenResume(); }}>
        Resume <ArrowUpRight size={15} />
      </a>
      <button
        className="nav-toggle"
        type="button"
        aria-label="Toggle menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a className="mobile-cta" href="#" onClick={(e) => { e.preventDefault(); onOpenResume(); setOpen(false); }}>Resume</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function SectionHeader({ eyebrow, title, accent, copy, flip = false }) {
  return (
    <>
      <DoodleDivider flip={flip} />
      <motion.div
        className="section-header"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">
          {title} <span>{accent}</span>
        </h2>
        <p className="section-copy">{copy}</p>
      </motion.div>
    </>
  );
}

function AboutSection() {
  return (
    <section className="about section-shell" id="about">
      <div className="about-grid">
        <div className="about-left-col">
          <motion.div
            className="portrait-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="paper-tape tape-top-left" />
            <span className="paper-tape tape-top-right" />
            <div className="portrait-doodle" aria-hidden="true">
              <img
                className="portrait-photo"
                src="/photos/profile-photo.jpeg"
                alt={`${profile.name} portrait`}
              />
              <span className="photo-outline" />
              <span className="tiny-shape shape-a" />
              <span className="tiny-shape shape-b" />
            </div>
            <div className="portrait-note">
              <span>Sketchbook owner</span>
              <strong>{profile.shortName || profile.name}</strong>
              <small>ideas in progress</small>
            </div>
          </motion.div>

          <motion.div
            className="education-stack"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="sub-label" style={{ 
              marginTop: '1rem', 
              marginBottom: '1rem', 
              fontFamily: 'var(--font-handwriting)', 
              fontSize: '1.6rem', 
              color: '#3b503d', 
              transform: 'rotate(-2deg)', 
              mixBlendMode: 'multiply' 
            }}>Education Timeline</h3>
            {education.map((item, index) => (
              <div className="education-item note-card" key={item.number} style={{ rotate: `${index % 2 === 0 ? "-1.2deg" : "1.4deg"}` }}>
                <span>{item.number}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.institution}</p>
                  <small>{item.meta}</small>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Animated Terminal Window Doodle */}
          <motion.div 
            className="terminal-anim-container"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ 
              marginTop: '4rem', 
              width: '100%', 
              background: '#121212',
              borderRadius: '12px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.08), 0 0 20px rgba(74, 246, 38, 0.05)',
              overflow: 'hidden',
              fontFamily: '"SF Mono", "Fira Code", monospace',
              fontSize: '0.85rem',
              color: '#d4d4d4',
              position: 'relative'
            }}
          >
            {/* CRT Scanline Overlay */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 4px, 3px 100%', pointerEvents: 'none', zIndex: 10, opacity: 0.3 }} />

            {/* Ambient Glow */}
            <div style={{ position: 'absolute', top: '-50px', left: '-50px', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(74, 246, 38, 0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

            {/* Animated Stars / Fireflies Background */}
            <div className="terminal-stars" aria-hidden="true">
              {[...Array(15)].map((_, i) => (
                <span key={i} className="floating-star" style={{ 
                  left: `${Math.random() * 100}%`, 
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }} />
              ))}
            </div>

            {/* Terminal Header */}
            <div style={{ 
              background: '#1e1e1e', 
              padding: '12px 16px', 
              display: 'flex', 
              alignItems: 'center',
              borderBottom: '1px solid #2a2a2a',
              position: 'relative',
              zIndex: 2
            }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56', boxShadow: '0 0 8px rgba(255,95,86,0.4)' }} />
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 8px rgba(255,189,46,0.4)' }} />
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f', boxShadow: '0 0 8px rgba(39,201,63,0.4)' }} />
              </div>
              <div style={{ flex: 1, textAlign: 'center', color: '#888', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
                vedaant-ambolkar ~ zsh
              </div>
            </div>

            {/* Terminal Body */}
            <div style={{ padding: '24px', minHeight: '300px', position: 'relative', zIndex: 2 }}>
              <div className="typewriter-line line-1">
                <span style={{ color: '#4af626', textShadow: '0 0 8px rgba(74,246,38,0.5)' }}>~ $</span> whoami
              </div>
              <div className="typewriter-line line-2" style={{ marginTop: '10px', color: '#e6e6e6', lineHeight: '1.6' }}>
                A Beginner Software Developer Who Loves<br/>Learning And Exploring Tech
              </div>
              
              <div className="typewriter-line line-3" style={{ marginTop: '20px' }}>
                <span style={{ color: '#4af626', textShadow: '0 0 8px rgba(74,246,38,0.5)' }}>~ $</span> ls interests/
              </div>
              <div className="typewriter-line line-4" style={{ marginTop: '10px', color: '#e6e6e6' }}>
                <span style={{ color: '#61afef' }}>AI/</span> <span style={{ color: '#c678dd' }}>designs/</span> <span style={{ color: '#e5c07b' }}>doodles/</span> <span style={{ color: '#98c379' }}>photography</span>
              </div>

              {/* Glowing Orb the cat watches */}
              <div className="glowing-orb-anim" style={{ position: 'absolute', top: '150px', right: '80px', width: '6px', height: '6px', background: '#fff', borderRadius: '50%', boxShadow: '0 0 15px 5px rgba(255,255,255,0.6)' }} />

              {/* Enhanced Animated SVG Cat */}
              <div className="typewriter-line line-5" style={{ 
                marginTop: '30px', 
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-end',
                height: '140px'
              }}>
                <svg width="140" height="160" viewBox="0 0 100 120" style={{ overflow: 'visible', filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.5))' }}>
                  {/* Soft Shadow */}
                  <ellipse cx="50" cy="118" rx="40" ry="8" fill="rgba(0,0,0,0.6)" />
                  
                  {/* Smooth Animated Tail */}
                  <g className="cat-tail-anim" style={{ transformOrigin: '75px 110px' }}>
                    <path d="M 72,110 C 90,120 110,120 120,110 C 128,102 125,92 115,95 C 100,100 85,95 72,110 Z" fill="#362a22" />
                  </g>

                  {/* Curvy Body */}
                  <path d="M 35,65 C 20,90 25,120 35,120 C 45,120 70,120 75,110 C 85,95 75,70 60,60 C 50,52 45,55 35,65 Z" fill="#e8d3c1" />
                  
                  {/* Aesthetic Dark Patch */}
                  <path d="M 52,60 C 65,70 78,85 72,105 C 68,115 60,110 52,102 C 42,90 42,75 52,60 Z" fill="#7a6252" opacity="0.9" />

                  {/* Soft Paws */}
                  <path d="M 32,95 C 25,105 28,120 35,120 C 42,120 45,115 45,105 Z" fill="#dcc5b1" />
                  <path d="M 62,100 C 68,110 78,120 70,120 C 65,120 62,115 60,110 Z" fill="#dcc5b1" />

                  {/* Elegant Collar */}
                  <path d="M 38,62 Q 50,68 60,60" stroke="#ff8b3d" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                  <circle cx="50" cy="65" r="4" fill="#ffd166" className="collar-bell" />

                  {/* Cute Head looking up-right */}
                  <g className="cat-head-anim" style={{ transformOrigin: '50px 50px' }}>
                    <path d="M 35,38 C 25,45 28,60 40,65 C 50,68 62,60 65,50 C 68,40 60,30 50,30 C 42,30 38,32 35,38 Z" fill="#e8d3c1" />
                    <path d="M 40,40 C 48,35 60,35 65,48 C 68,55 60,65 50,60 C 42,55 38,48 40,40 Z" fill="#362a22" />

                    {/* Left Ear */}
                    <path d="M 35,42 L 28,20 C 26,16 32,15 36,18 L 48,35 Z" fill="#241b15" />
                    {/* Right Ear */}
                    <path d="M 55,32 L 68,18 C 72,15 75,20 72,24 L 62,45 Z" fill="#241b15" />

                    {/* Subtle Highlight */}
                    <ellipse cx="58" cy="42" rx="2" ry="4" fill="rgba(255,255,255,0.2)" transform="rotate(30 58 42)" />

                    {/* Whiskers */}
                    <path d="M 30,45 Q 15,40 10,42" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
                    <path d="M 28,50 Q 12,48 8,50" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
                    <path d="M 30,55 Q 15,58 12,62" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
                  </g>
                </svg>
              </div>

              {/* Blinking Cursor - Glowing Green */}
              <div className="blinking-cursor" style={{
                position: 'absolute',
                bottom: '30px',
                right: '30px',
                width: '12px',
                height: '22px',
                background: '#4af626',
                boxShadow: '0 0 10px rgba(74,246,38,0.8)'
              }} />
            </div>
          </motion.div>
        </div>
        <motion.div
          className="about-content"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <p className="eyebrow">page 01 / profile sketch</p>
          <h1 className="hero-title">
            {profile.greeting.split(profile.name)[0]}
            <span>{profile.name}</span>
            {profile.greeting.split(profile.name)[1]}
          </h1>
          <p className="hero-role">{profile.role}</p>

          <div className="info-strip">
            <div>
              <strong>Location</strong>
              <span>{profile.location}</span>
            </div>
            <div>
              <strong>Looking for</strong>
              <span>Internships, projects, and creative builds</span>
            </div>
          </div>

          <div className="sketch-strip">
            <span />
            <strong>Ideas, code, color, and curiosity.</strong>
            <span />
          </div>

          {profile.bio.map((para) => (
            <p key={para} className="body-text">{para}</p>
          ))}

          <h3 className="sub-label">Pinned contacts</h3>
          <div className="contact-row">
            <a href={`mailto:${profile.email}`} className="contact-link">
              <Mail size={16} /> {profile.email}
            </a>
            <span className="contact-link">
              <Phone size={16} /> {profile.phone}
            </span>
          </div>

          <div className="social-row">
            <a href={profile.github} className="social-icon" aria-label="GitHub"><Github size={20} /></a>
            <a href={profile.linkedin} className="social-icon" aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a href={profile.instagram} target="_blank" rel="noreferrer" className="social-icon" aria-label="Instagram"><Instagram size={20} /></a>
          </div>

          <div className="future-projects-section" style={{ marginTop: '5rem', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>what's next / ideas brewing</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color: 'var(--ink)', transform: 'rotate(-1deg)' }}>
                Future Projects <span style={{ color: 'var(--orange)' }}>✦</span>
              </h3>
              <p style={{ fontFamily: 'var(--font-accent)', fontSize: '1.1rem', color: 'var(--ink-soft)', marginTop: '0.3rem' }}>Things I'm excited to build next</p>
            </div>

            <div className="future-cards-grid">
              {/* Card 1 — Desktop Assistant */}
              <motion.div
                className="future-card"
                style={{ '--card-accent': '#6a7a5d', '--card-glow': 'rgba(106,122,93,0.15)' }}
                variants={popIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0 }}
              >
                <span className="paper-tape tape-top-center washi-tape" style={{ background: '#6a7a5d' }} />
                <div className="future-card-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="#6a7a5d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="6" y="6" width="36" height="28" rx="3" />
                    <line x1="24" y1="34" x2="24" y2="40" />
                    <line x1="16" y1="40" x2="32" y2="40" />
                    <circle cx="24" cy="18" r="4" fill="rgba(106,122,93,0.2)" />
                    <path d="M16 26 C16 22 20 19 24 19 C28 19 32 22 32 26" />
                    <circle cx="34" cy="10" r="2" fill="#6a7a5d" className="future-card-dot-blink" />
                  </svg>
                </div>
                <span className="future-card-number">01</span>
                <h4 className="future-card-title">Desktop Assistant</h4>
                <p className="future-card-desc">
                  A smart desktop companion that sits on my screen, observes my workflow, and provides real-time suggestions, automation, and context-aware help.
                </p>
                <div className="future-card-tags">
                  <span>Python</span><span>AI</span><span>Desktop</span><span>Automation</span>
                </div>
                <div className="future-card-status">
                  <Sparkles size={14} /> Ideation Phase
                </div>
              </motion.div>

              {/* Card 2 — Distraction Alert */}
              <motion.div
                className="future-card"
                style={{ '--card-accent': '#c46a6a', '--card-glow': 'rgba(196,106,106,0.15)' }}
                variants={popIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <span className="paper-tape tape-top-center washi-tape" style={{ background: '#c46a6a' }} />
                <div className="future-card-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="#c46a6a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M24 4 L24 24" />
                    <circle cx="24" cy="24" r="18" strokeDasharray="4 3" />
                    <polygon points="24,8 26,14 24,12 22,14" fill="#c46a6a" />
                    <circle cx="24" cy="30" r="2" fill="#c46a6a" />
                    <path d="M10 38 C10 38 14 36 18 38" className="future-card-wave" />
                    <path d="M30 38 C30 38 34 36 38 38" className="future-card-wave" style={{ animationDelay: '0.3s' }} />
                  </svg>
                </div>
                <span className="future-card-number">02</span>
                <h4 className="future-card-title">Distraction Alert</h4>
                <p className="future-card-desc">
                  An AI focus assistant that monitors attention patterns and plays a beep sound whenever I get distracted or lose focus during work sessions.
                </p>
                <div className="future-card-tags">
                  <span>Computer Vision</span><span>AI</span><span>Focus</span><span>Productivity</span>
                </div>
                <div className="future-card-status">
                  <Sparkles size={14} /> Ideation Phase
                </div>
              </motion.div>

              {/* Card 3 — Horror Game */}
              <motion.div
                className="future-card"
                style={{ '--card-accent': '#5e4a6d', '--card-glow': 'rgba(94,74,109,0.15)' }}
                variants={popIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <span className="paper-tape tape-top-center washi-tape" style={{ background: '#5e4a6d' }} />
                <div className="future-card-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="#5e4a6d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="8" y="12" width="32" height="24" rx="2" />
                    <circle cx="18" cy="24" r="5" />
                    <circle cx="18" cy="24" r="2" fill="rgba(94,74,109,0.25)" />
                    <rect x="28" y="18" width="4" height="4" rx="1" />
                    <rect x="34" y="22" width="4" height="4" rx="1" />
                    <rect x="28" y="26" width="4" height="4" rx="1" />
                    <line x1="18" y1="36" x2="18" y2="42" />
                    <line x1="30" y1="36" x2="30" y2="42" />
                    <path d="M14 8 L14 12" strokeDasharray="2 2" opacity="0.5" />
                    <path d="M24 6 L24 12" strokeDasharray="2 2" opacity="0.5" />
                    <path d="M34 8 L34 12" strokeDasharray="2 2" opacity="0.5" />
                  </svg>
                </div>
                <span className="future-card-number">03</span>
                <h4 className="future-card-title">Survival Horror Game</h4>
                <p className="future-card-desc">
                  A dark, atmospheric survival horror game inspired by Resident Evil — featuring exploration, puzzles, resource management, and immersive storytelling.
                </p>
                <div className="future-card-tags">
                  <span>Unity</span><span>C#</span><span>Game Dev</span><span>3D</span>
                </div>
                <div className="future-card-status">
                  <Sparkles size={14} /> Dream Project
                </div>
              </motion.div>

              {/* Card 4 — Cybersecurity Scanner */}
              <motion.div
                className="future-card"
                style={{ '--card-accent': '#5e7b99', '--card-glow': 'rgba(94,123,153,0.15)' }}
                variants={popIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <span className="paper-tape tape-top-center washi-tape" style={{ background: '#5e7b99' }} />
                <div className="future-card-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="#5e7b99" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M24 4 L40 12 L40 24 C40 34 32 42 24 44 C16 42 8 34 8 24 L8 12 Z" />
                    <path d="M24 4 L40 12 L40 24 C40 34 32 42 24 44" fill="rgba(94,123,153,0.08)" />
                    <circle cx="24" cy="22" r="6" />
                    <line x1="24" y1="19" x2="24" y2="25" />
                    <circle cx="24" cy="28" r="1" fill="#5e7b99" />
                    <path d="M16 34 L20 30" opacity="0.4" />
                    <path d="M32 34 L28 30" opacity="0.4" />
                  </svg>
                </div>
                <span className="future-card-number">04</span>
                <h4 className="future-card-title">Vulnerability Scanner</h4>
                <p className="future-card-desc">
                  A cybersecurity tool where I paste a web portal URL and it scans the entire page for vulnerabilities — XSS, SQL injection, open ports, and more.
                </p>
                <div className="future-card-tags">
                  <span>Python</span><span>Cybersecurity</span><span>Scanning</span><span>Web</span>
                </div>
                <div className="future-card-status">
                  <Sparkles size={14} /> Research Phase
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SpiralBinding({ side }) {
  const isLeft = side === 'left';
  return (
    <div style={{
      position: 'absolute',
      top: '30px',
      bottom: '30px',
      [isLeft ? 'left' : 'right']: 0,
      width: '20px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      zIndex: 50,
      pointerEvents: 'none'
    }}>
      {Array.from({ length: 14 }).map((_, i) => (
        <div key={i} style={{ position: 'relative', width: '100%', height: '14px' }}>
          {/* Hole punch */}
          <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', [isLeft ? 'left' : 'right']: '6px', width: '8px', height: '8px', borderRadius: '50%', background: '#111', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.8)' }} />
          {/* Metal Ring */}
          <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', [isLeft ? 'left' : 'right']: '-8px', width: '22px', height: '5px', background: 'linear-gradient(to bottom, #f5f5f5, #b0b0b0, #707070)', borderRadius: '3px', boxShadow: '0 2px 4px rgba(0,0,0,0.4)', zIndex: 2 }} />
        </div>
      ))}
    </div>
  );
}

const NotebookPage = React.forwardRef((props, ref) => {
  return (
    <div className={`flipbook-page ${props.className || ''}`} ref={ref} data-density={props.density || 'soft'}>
      <div className="page-content" style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
        {props.children}
        {props.spiral && <SpiralBinding side={props.spiral} />}
      </div>
    </div>
  );
});

function SkillsSection() {
  const doodleIcons = [
    // 01 Coding: < />
    <svg viewBox="0 0 24 24" fill="none" stroke="#6a7a5d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>,
    // 02 Web: Globe
    <svg viewBox="0 0 24 24" fill="none" stroke="#8775a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>,
    // 03 App: Phone
    <svg viewBox="0 0 24 24" fill="none" stroke="#6a7a5d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>,
    // 04 Data: DB Cylinders
    <svg viewBox="0 0 24 24" fill="none" stroke="#5e7b99" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>,
    // 05 Tools: Gear
    <svg viewBox="0 0 24 24" fill="none" stroke="#d68a4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>,
    // 06 Human: People
    <svg viewBox="0 0 24 24" fill="none" stroke="#c46a6a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
    // 07 Exploring: Telescope
    <svg viewBox="0 0 24 24" fill="none" stroke="#8775a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12l-5.3-5.3a2 2 0 0 0-2.8 0L3.1 17.5a2 2 0 0 0 0 2.8 2 2 0 0 0 2.8 0l10.8-10.8a2 2 0 0 0 0-2.8L22 12z"></path><path d="M10 14l-6 6"></path><path d="M14 10l-6-6"></path><path d="M16 16l4 4"></path></svg>
  ];

  const tapeColors = ['#ff8b99', '#7aa8ff', '#54c7b8', '#7aa8ff', '#ffb74d', '#ff8b99', '#c678dd'];
  const rotations = ['-1.5deg', '1deg', '-1deg', '2deg', '-2deg', '1.5deg', '-1.5deg', '2deg', '-2deg', '1deg', '-1deg', '1.5deg', '-1.5deg'];
  const pinColors = ['#e05252', '#d6ca38', '#4287f5', '#4287f5', '#e05252', '#d6ca38', '#4287f5', '#e05252', '#d6ca38', '#4287f5', '#e05252', '#d6ca38', '#4287f5'];

  const pinnedMemoryImages = [
    "image.png", "image copy.png", "image copy 2.png", "image copy 3.png",
    "image copy 4.png", "image copy 5.png", "image copy 6.png", "image copy 7.png",
    "image copy 8.png", "image copy 9.png", "image copy 10.png", "image copy 11.png",
    "image copy 12.png"
  ];

  const chunkedImages = pinnedMemoryImages.map(img => [img]);

  const [isMobileView, setIsMobileView] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isMobileView) {
    return (
      <section className="skills section-shell" id="skills" style={{ position: 'relative', overflow: 'hidden', paddingBottom: '4rem' }}>
        <SectionHeader
          eyebrow="desk drawer / tools"
          title="Tools"
          accent="& Colors"
          copy="Languages, frameworks, and working habits I keep reaching for."
          align="center"
        />

        <div className="skills-mobile-flow" style={{ position: 'relative', zIndex: 1, padding: '1rem' }}>
          {/* Whoami Lined Paper */}
          <div className="corkboard-note lined-paper interactive-note" style={{ rotate: '-1.5deg', width: '100%', marginBottom: '2rem' }}>
            <span className="paper-tape tape-top-center washi-tape" style={{ background: '#d68a4a' }} />
            <div style={{ fontFamily: '"SF Mono", "Fira Code", monospace', fontSize: '0.85rem', color: '#4a3f35', marginTop: '1rem', lineHeight: '1.6' }}>
              <strong>{'>'} whoami</strong><br/><br/>
              A beginner software developer who loves learning and exploring tech.
            </div>
          </div>

          {/* Stickies */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div className="corkboard-note sticky-yellow interactive-note" style={{ rotate: '1.5deg' }}>
              <span className="paper-tape tape-top-center washi-tape" style={{ width: '60px', transform: 'translateX(-50%) rotate(-1deg)', background: '#e0d5c1' }} />
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#544c35', lineHeight: '1.3' }}>
                Currently learning AI and building cool things! <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d68a4a" strokeWidth="2" style={{ display: 'inline', verticalAlign: 'middle', animation: 'spin 10s linear infinite' }}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </p>
            </div>
            <div className="corkboard-note sticky-pink interactive-note" style={{ rotate: '-1.5deg' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: '#663b44', marginBottom: '0.5rem', borderBottom: '1px solid rgba(102, 59, 68, 0.2)', paddingBottom: '5px' }}>Today's Plan:</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontFamily: 'var(--font-display)', fontSize: '1rem', color: '#663b44' }}>
                <li className="checklist-item"><span className="checkbox" style={{ width: '14px', height: '14px' }}>✓</span> Code</li>
                <li className="checklist-item"><span className="checkbox" style={{ width: '14px', height: '14px' }}>✓</span> Learn</li>
                <li className="checklist-item"><span className="checkbox" style={{ width: '14px', height: '14px' }}>✓</span> Improve</li>
                <li className="checklist-item"><span className="checkbox" style={{ width: '14px', height: '14px' }}>✓</span> Repeat</li>
              </ul>
              <div style={{ textAlign: 'right', marginTop: '5px', fontSize: '1rem', color: '#d66a6a', animation: 'heartbeat 2s infinite' }}>♡</div>
            </div>
          </div>

          {/* Tools & Frameworks Cards */}
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: '#4a3f35', marginBottom: '1.5rem', borderBottom: '2px dashed rgba(0,0,0,0.1)', paddingBottom: '8px' }}>Tools & Frameworks</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
            {skillCategories.map((cat, i) => (
              <div className="skill-torn-card" key={cat.number} style={{ rotate: rotations[i % rotations.length], width: '100%' }}>
                <span className="paper-tape tape-top-center washi-tape" style={{ background: tapeColors[i % tapeColors.length], width: '60px' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                  <span style={{ background: tapeColors[i % tapeColors.length], color: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>{cat.number}</span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', margin: 0, color: '#4a3f35', textTransform: 'uppercase' }}>{cat.title}</h3>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1 }}>
                    {cat.items.map((item) => (
                      <li key={item} style={{ position: 'relative', paddingLeft: '14px', marginBottom: '6px', fontSize: '0.9rem', color: '#555', lineHeight: '1.5' }}>
                        <span style={{ position: 'absolute', left: 0, top: '7px', width: '6px', height: '6px', borderRadius: '50%', background: tapeColors[i % tapeColors.length], opacity: 0.6 }} />{item}
                      </li>
                    ))}
                  </ul>
                  <div style={{ width: '38px', opacity: 0.5, flexShrink: 0, marginLeft: '10px' }}>{doodleIcons[i]}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Notes Row 2 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
            <div className="corkboard-note sticky-pink interactive-note" style={{ rotate: '-1deg' }}>
              <span className="paper-tape tape-top-center washi-tape" style={{ background: '#ff8b99', width: '50px' }} />
              <h4 style={{ fontFamily: 'var(--font-display)', margin: 0, fontSize: '1rem', color: '#663b44', borderBottom: '1px dashed rgba(102, 59, 68, 0.3)', paddingBottom: '5px' }}>Current Obsessions</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0 0', fontFamily: 'var(--font-accent)', fontSize: '0.9rem', color: '#663b44', lineHeight: '1.6' }}>
                <li>✦ 3D Web Dev</li>
                <li>✦ AI Agents</li>
                <li>✦ Retro UI</li>
              </ul>
            </div>
            <div className="corkboard-note sticky-yellow interactive-note" style={{ rotate: '1.5deg' }}>
              <span className="push-pin" style={{ top: '5px', left: '50%', transform: 'translateX(-50%)', background: '#d6ca38' }} />
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', color: '#544c35', textAlign: 'center', marginTop: '10px' }}>
                "Make it work,<br/>make it right,<br/>make it fast."
              </p>
              <p style={{ textAlign: 'right', fontSize: '0.75rem', fontStyle: 'italic', color: '#888', marginTop: '5px' }}>- Kent Beck</p>
            </div>
            <div className="corkboard-note sticky-blue interactive-note" style={{ rotate: '-2deg' }}>
              <span className="paper-tape tape-top-left washi-tape" style={{ background: '#7aa8ff' }} />
              <h4 style={{ fontFamily: 'var(--font-display)', margin: 0, fontSize: '0.9rem', color: '#354c5c', textAlign: 'center' }}>Weekly Stats</h4>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px', marginTop: '10px' }}>
                <span style={{ fontSize: '1.2rem' }}>☕</span> <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: '#354c5c' }}>12 cups</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
                <span style={{ fontSize: '1.2rem' }}>💻</span> <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: '#354c5c' }}>40h+</span>
              </div>
            </div>
          </div>

          {/* Pinned Memories */}
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: '#4a3f35', marginBottom: '1.5rem', borderBottom: '2px dashed rgba(0,0,0,0.1)', paddingBottom: '8px' }}>Pinned Memories</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', alignItems: 'center', marginBottom: '4rem' }}>
            {pinnedMemoryImages.map((img, globalIndex) => {
              const aestheticSlogans = [
                "✨ Officially certified & always learning.",
                "🚀 Another milestone achieved!",
                "💡 Innovating one project at a time.",
                "🏆 Hard work turning into reality.",
                "🌟 Proud of this journey.",
                "🔥 Turning ideas into impact.",
                "💻 Code, build, deploy, repeat.",
                "🎯 Pushing boundaries & exploring new tech.",
                "🏅 Tech fest memories to cherish.",
                "🥇 Always building, always growing.",
                "📜 A small step for a big vision.",
                "🎖️ Passion meets dedication.",
                "✨ Making it happen."
              ];
              const slogan = aestheticSlogans[globalIndex % aestheticSlogans.length];
              return (
                <div className="cert-polaroid" key={img} style={{ rotate: rotations[globalIndex % rotations.length], width: '90%', maxWidth: '400px', background: '#fff', padding: '12px 12px 48px 12px', boxShadow: '0 8px 20px rgba(0,0,0,0.1)', position: 'relative', border: '1px solid rgba(0,0,0,0.08)' }}>
                  <span className="push-pin" style={{ top: '8px', left: '50%', transform: 'translateX(-50%)', background: pinColors[globalIndex % pinColors.length] }} />
                  <div style={{ width: '100%', background: '#fafafa', border: '1px solid #eee', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    <img src={`/pinned_memories/${encodeURIComponent(img)}`} alt="Memory" style={{ width: '100%', height: 'auto', display: 'block' }} />
                  </div>
                  <p style={{ fontFamily: 'var(--font-handwriting)', textAlign: 'center', color: '#544c35', fontSize: '0.95rem', position: 'absolute', bottom: '12px', width: '100%', left: 0, margin: 0, transform: 'rotate(-0.5deg)', opacity: 0.9 }}>
                    {slogan}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Always Remember Note */}
          <div className="corkboard-note lined-paper" style={{ rotate: '1deg', width: '100%' }}>
            <span className="paper-tape tape-top-center" style={{ background: '#ffb74d' }} />
            <h4 style={{ fontFamily: 'var(--font-display)', margin: 0, fontSize: '1.1rem', color: '#4a3f35', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '4px' }}>Always Remember</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0 0', fontFamily: 'var(--font-accent)', fontSize: '0.9rem', color: '#555', lineHeight: '1.8' }}>
              <li><span style={{ color: '#e05252' }}>♥</span> Be curious</li>
              <li><span style={{ color: '#e05252' }}>♥</span> Keep learning</li>
              <li><span style={{ color: '#e05252' }}>♥</span> Stay consistent</li>
              <li><span style={{ color: '#e05252' }}>♥</span> Enjoy the process</li>
            </ul>
          </div>
        </div>

        {/* Footer Doodles */}
        <div style={{ marginTop: '3rem', width: '100%', display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', fontFamily: 'var(--font-display)', color: '#4a3f35', borderTop: '2px dashed rgba(0,0,0,0.1)', paddingTop: '2rem', fontSize: '0.95rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>
            <span>Fueled by Coffee & Curiosity</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
            <span>Lo-fi beats & vibes</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="skills section-shell" id="skills" style={{ position: 'relative', overflow: 'hidden', paddingBottom: '4rem' }}>
      <SectionHeader
        eyebrow="desk drawer / tools"
        title="Tools"
        accent="& Colors"
        copy="Languages, frameworks, and working habits I keep reaching for."
        align="center"
      />

      <div className="notebook-desk-area" style={{ position: 'relative', width: '100%', minHeight: '1100px', marginTop: '0.5rem', zIndex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        
        {/* Aesthetic Background Desk Elements */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
          <PaintSplatter color="#8faab8" style={{ position: 'absolute', top: '5%', right: '10%', width: '250px', opacity: 0.15, transform: 'scale(1.5) rotate(45deg)' }} />
          <PaintSplatter color="#e6a8a8" style={{ position: 'absolute', bottom: '15%', left: '5%', width: '300px', opacity: 0.12, transform: 'scale(2) rotate(-20deg)' }} />
          <svg viewBox="0 0 100 100" style={{ position: 'absolute', bottom: '10%', right: '5%', width: '180px', opacity: 0.1, transform: 'rotate(15deg)' }}>
            <circle cx="50" cy="50" r="40" fill="none" stroke="#6a4c36" strokeWidth="3" />
          </svg>
        </div>

        {/* 3D Interactive Flipbook */}
        <div style={{ position: 'relative', zIndex: 5, perspective: '2000px', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.15))' }}>
          <HTMLFlipBook 
            width={850} 
            height={1100} 
            size="stretch" 
            minWidth={500} 
            maxWidth={1000} 
            minHeight={600} 
            maxHeight={1300} 
            maxShadowOpacity={0.2} 
            showCover={true} 
            usePortrait={false}
            mobileScrollSupport={true}
            className="aesthetic-flipbook"
          >
            {/* Page 0: Front Cover (Right) */}
            <NotebookPage density="hard" className="book-cover" spiral="left">
              <div style={{ position: 'absolute', inset: 0, background: '#1e3a5f', backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '4px 4px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '40px', textAlign: 'center', borderRight: '8px solid rgba(0,0,0,0.3)', borderLeft: '2px solid rgba(255,255,255,0.1)', borderRadius: '4px 10px 10px 4px' }}>
                <div style={{ width: '100%', height: '100%', border: '1px solid rgba(255,255,255,0.2)', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
                  <span className="paper-tape tape-top-center washi-tape" style={{ background: '#d68a4a', width: '100px' }} />
                  <h2 style={{ fontFamily: 'var(--font-display)', color: '#d4c8a5', fontSize: '2.5rem', marginBottom: '1rem', textShadow: '0 0 10px rgba(212,200,165,0.3), 1px 2px 4px rgba(0,0,0,0.5)' }}>Tools & Colors</h2>
                  <p style={{ fontFamily: 'var(--font-accent)', color: '#a0b0a0', fontSize: '1.2rem', fontStyle: 'italic' }}>A Developer's Sketchbook</p>
                  <p style={{ fontFamily: 'var(--font-mono)', color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', position: 'absolute', bottom: '20px', left: '0', width: '100%' }}>VOL. 1 / VEDAANT</p>
                </div>
              </div>
            </NotebookPage>

            {/* Page 1: Inside Front Cover (Left) */}
            <NotebookPage className="book-inside-cover" spiral="right">
              <div style={{ position: 'absolute', inset: 0, background: '#e8e4db', borderRight: '1px solid rgba(0,0,0,0.05)' }}>
                <div style={{ position: 'absolute', top: '15%', left: '15%', opacity: 0.4 }}>
                  <p style={{ fontFamily: 'var(--font-accent)', fontSize: '1rem', color: '#666', borderBottom: '1px solid #aaa' }}>Return to: V. Ambolkar</p>
                </div>
                {/* Lined Paper Note */}
                <div className="corkboard-note lined-paper interactive-note" style={{ position: 'absolute', bottom: '20%', right: '10%', width: '240px', rotate: '-3deg' }}>
                  <span className="paper-tape tape-top-center washi-tape" style={{ background: '#d68a4a' }} />
                  <div style={{ fontFamily: '"SF Mono", "Fira Code", monospace', fontSize: '0.75rem', color: '#4a3f35', marginTop: '1rem', lineHeight: '1.6' }}>
                    <strong>{'>'} whoami</strong><br/><br/>
                    A beginner software developer who loves learning and exploring tech.
                  </div>
                </div>
              </div>
            </NotebookPage>

            {/* Page 2: Right Page (Notes) */}
            <NotebookPage className="book-page" spiral="left">
              <div style={{ position: 'absolute', top: '40px', left: '40px' }}>
                {/* Yellow Sticky */}
                <div className="corkboard-note sticky-yellow interactive-note" style={{ width: '200px', rotate: '4deg', marginBottom: '30px' }}>
                  <span className="paper-tape tape-top-center washi-tape" style={{ width: '60px', transform: 'translateX(-50%) rotate(-3deg)', background: '#e0d5c1' }} />
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#544c35', lineHeight: '1.3' }}>
                    Currently learning AI and building cool things! <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d68a4a" strokeWidth="2" style={{ display: 'inline', verticalAlign: 'middle', animation: 'spin 10s linear infinite' }}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  </p>
                </div>
                {/* Pink Sticky */}
                <div className="corkboard-note sticky-pink interactive-note" style={{ width: '180px', rotate: '-5deg', marginLeft: '30px' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: '#663b44', marginBottom: '0.5rem', borderBottom: '1px solid rgba(102, 59, 68, 0.2)', paddingBottom: '5px' }}>Today's Plan:</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontFamily: 'var(--font-display)', fontSize: '1rem', color: '#663b44' }}>
                    <li className="checklist-item"><span className="checkbox" style={{ width: '14px', height: '14px' }}>✓</span> Code</li>
                    <li className="checklist-item"><span className="checkbox" style={{ width: '14px', height: '14px' }}>✓</span> Learn</li>
                    <li className="checklist-item"><span className="checkbox" style={{ width: '14px', height: '14px' }}>✓</span> Improve</li>
                    <li className="checklist-item"><span className="checkbox" style={{ width: '14px', height: '14px' }}>✓</span> Repeat</li>
                  </ul>
                  <div style={{ textAlign: 'right', marginTop: '5px', fontSize: '1rem', color: '#d66a6a', animation: 'heartbeat 2s infinite' }}>♡</div>
                </div>
              </div>
            </NotebookPage>

            {/* Page 3: Left Page (Skills 1-2) */}
            <NotebookPage className="book-page" spiral="right">
              <div style={{ padding: '30px 20px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: '#4a3f35', marginBottom: '20px', borderBottom: '2px dashed rgba(0,0,0,0.1)', paddingBottom: '10px' }}>Tools & Frameworks</h3>
                {skillCategories.slice(0, 2).map((cat, i) => (
                  <div className="skill-torn-card" key={cat.number} style={{ rotate: rotations[i], width: '100%', marginBottom: '20px' }}>
                    <span className="paper-tape tape-top-center washi-tape" style={{ background: tapeColors[i], width: '60px' }} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                      <span style={{ background: tapeColors[i], color: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>{cat.number}</span>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', margin: 0, color: '#4a3f35', textTransform: 'uppercase' }}>{cat.title}</h3>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1 }}>
                        {cat.items.map((item) => (
                          <li key={item} style={{ position: 'relative', paddingLeft: '14px', marginBottom: '4px', fontSize: '0.85rem', color: '#555' }}>
                            <span style={{ position: 'absolute', left: 0, top: '6px', width: '6px', height: '6px', borderRadius: '50%', background: tapeColors[i], opacity: 0.6 }} />{item}
                          </li>
                        ))}
                      </ul>
                      <div style={{ width: '40px', opacity: 0.6 }}>{doodleIcons[i]}</div>
                    </div>
                  </div>
                ))}
              </div>
            </NotebookPage>

            {/* Page 4: Right Page (Skills 3-4) */}
            <NotebookPage className="book-page" spiral="left">
              <div style={{ padding: '30px 20px' }}>
                {skillCategories.slice(2, 4).map((cat, i) => (
                  <div className="skill-torn-card" key={cat.number} style={{ rotate: rotations[i+2], width: '100%', marginBottom: '20px' }}>
                    <span className="paper-tape tape-top-center washi-tape" style={{ background: tapeColors[i+2], width: '60px' }} />
                    {i === 0 && <span className="push-pin" style={{ top: '5px', right: '20px', background: '#6a7a5d' }} />}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                      <span style={{ background: tapeColors[i+2], color: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>{cat.number}</span>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', margin: 0, color: '#4a3f35', textTransform: 'uppercase' }}>{cat.title}</h3>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1 }}>
                        {cat.items.map((item) => (
                          <li key={item} style={{ position: 'relative', paddingLeft: '14px', marginBottom: '4px', fontSize: '0.85rem', color: '#555' }}>
                            <span style={{ position: 'absolute', left: 0, top: '6px', width: '6px', height: '6px', borderRadius: '50%', background: tapeColors[i+2], opacity: 0.6 }} />{item}
                          </li>
                        ))}
                      </ul>
                      <div style={{ width: '40px', opacity: 0.6 }}>{doodleIcons[i+2]}</div>
                    </div>
                  </div>
                ))}
                
                {/* Small Blue Sticky */}
                <div className="corkboard-note sticky-blue interactive-note" style={{ width: '140px', rotate: '-6deg', margin: '20px auto 0' }}>
                  <span className="paper-tape tape-top-left washi-tape" style={{ background: '#d4c8a5' }} />
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#354c5c', textAlign: 'center', margin: '0.5rem 0' }}>
                    Small steps ♡
                  </p>
                </div>
              </div>
            </NotebookPage>

            {/* Page 5: Left Page (Skills 5-6) */}
            <NotebookPage className="book-page" spiral="right">
              <div style={{ padding: '30px 20px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: '#4a3f35', marginBottom: '20px', borderBottom: '2px dashed rgba(0,0,0,0.1)', paddingBottom: '10px' }}>Soft Skills & Tools</h3>
                {skillCategories.slice(4, 6).map((cat, i) => (
                  <div className="skill-torn-card" key={cat.number} style={{ rotate: rotations[i+4], width: '100%', marginBottom: '20px' }}>
                    <span className="paper-tape tape-top-center washi-tape" style={{ background: tapeColors[i+4], width: '60px' }} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                      <span style={{ background: tapeColors[i+4], color: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>{cat.number}</span>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', margin: 0, color: '#4a3f35', textTransform: 'uppercase' }}>{cat.title}</h3>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1 }}>
                        {cat.items.map((item) => (
                          <li key={item} style={{ position: 'relative', paddingLeft: '14px', marginBottom: '4px', fontSize: '0.85rem', color: '#555' }}>
                            <span style={{ position: 'absolute', left: 0, top: '6px', width: '6px', height: '6px', borderRadius: '50%', background: tapeColors[i+4], opacity: 0.6 }} />{item}
                          </li>
                        ))}
                      </ul>
                      <div style={{ width: '40px', opacity: 0.6 }}>{doodleIcons[i+4]}</div>
                    </div>
                  </div>
                ))}
              </div>
            </NotebookPage>

            {/* Page 6: Right Page (Skill 7 & Cat) */}
            <NotebookPage className="book-page" spiral="left">
              <div style={{ padding: '40px 30px', position: 'relative', height: '100%' }}>
                {skillCategories.slice(6, 7).map((cat, i) => (
                  <div className="skill-torn-card" key={cat.number} style={{ rotate: rotations[6], width: '100%', marginBottom: '20px' }}>
                    <span className="paper-tape tape-top-center washi-tape" style={{ background: tapeColors[6], width: '60px' }} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                      <span style={{ background: tapeColors[6], color: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>{cat.number}</span>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', margin: 0, color: '#4a3f35', textTransform: 'uppercase' }}>{cat.title}</h3>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1 }}>
                        {cat.items.map((item) => (
                          <li key={item} style={{ position: 'relative', paddingLeft: '14px', marginBottom: '4px', fontSize: '0.85rem', color: '#555' }}>
                            <span style={{ position: 'absolute', left: 0, top: '6px', width: '6px', height: '6px', borderRadius: '50%', background: tapeColors[6], opacity: 0.6 }} />{item}
                          </li>
                        ))}
                      </ul>
                      <div style={{ width: '40px', opacity: 0.6 }}>{doodleIcons[6]}</div>
                    </div>
                  </div>
                ))}

                {/* Additional Content to fill empty space */}
                <div style={{ display: 'flex', gap: '20px', marginTop: '40px', flexWrap: 'wrap' }}>
                  <div className="corkboard-note sticky-pink interactive-note" style={{ width: '170px', rotate: '2deg' }}>
                    <span className="paper-tape tape-top-center washi-tape" style={{ background: '#ff8b99', width: '50px' }} />
                    <h4 style={{ fontFamily: 'var(--font-display)', margin: 0, fontSize: '1rem', color: '#663b44', borderBottom: '1px dashed rgba(102, 59, 68, 0.3)', paddingBottom: '5px' }}>Current Obsessions</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0 0', fontFamily: 'var(--font-accent)', fontSize: '0.85rem', color: '#663b44', lineHeight: '1.6' }}>
                      <li>✦ 3D Web Dev</li>
                      <li>✦ AI Agents</li>
                      <li>✦ Retro UI</li>
                    </ul>
                  </div>

                  <div className="corkboard-note sticky-yellow interactive-note" style={{ width: '160px', rotate: '-4deg', marginTop: '30px' }}>
                    <span className="push-pin" style={{ top: '5px', left: '50%', transform: 'translateX(-50%)', background: '#d6ca38' }} />
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', color: '#544c35', textAlign: 'center', marginTop: '10px' }}>
                      "Make it work,<br/>make it right,<br/>make it fast."
                    </p>
                    <p style={{ textAlign: 'right', fontSize: '0.7rem', fontStyle: 'italic', color: '#888', marginTop: '5px' }}>- Kent Beck</p>
                  </div>
                  
                  <div className="corkboard-note sticky-blue interactive-note" style={{ width: '150px', rotate: '3deg', marginTop: '10px', marginLeft: '10px' }}>
                    <span className="paper-tape tape-top-left washi-tape" style={{ background: '#7aa8ff' }} />
                    <h4 style={{ fontFamily: 'var(--font-display)', margin: 0, fontSize: '0.9rem', color: '#354c5c', textAlign: 'center' }}>Weekly Stats</h4>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px', marginTop: '10px' }}>
                      <span style={{ fontSize: '1.2rem' }}>☕</span> <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: '#354c5c' }}>12 cups</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
                      <span style={{ fontSize: '1.2rem' }}>💻</span> <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: '#354c5c' }}>40h+</span>
                    </div>
                  </div>
                </div>

                {/* The Cat & Currently Building */}
                <div style={{ position: 'absolute', bottom: '20px', right: '10px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', zIndex: 10 }}>
                  <div className="corkboard-note" style={{ background: '#f8f4e6', padding: '15px', width: '160px', rotate: '-3deg', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', marginBottom: '-20px', marginRight: '20px', zIndex: 2 }}>
                    <span className="paper-tape tape-top-center" style={{ background: '#f5d76e' }} />
                    <h4 style={{ fontFamily: 'var(--font-display)', margin: 0, fontSize: '0.8rem', color: '#4a3f35', textTransform: 'uppercase', background: '#ffe4b5', display: 'inline-block', padding: '0 4px' }}>Currently Building</h4>
                    <p style={{ fontFamily: 'var(--font-accent)', fontSize: '0.75rem', color: '#555', marginTop: '8px', fontStyle: 'italic' }}>Something awesome. ♡</p>
                  </div>
                  
                  <svg width="120" height="150" viewBox="0 0 100 120" style={{ overflow: 'visible', filter: 'drop-shadow(-3px 3px 3px rgba(0,0,0,0.15))', zIndex: 3 }}>
                    <ellipse cx="50" cy="115" rx="35" ry="6" fill="rgba(0,0,0,0.1)" />
                    <path d="M 68,105 C 80,115 100,115 110,110 C 115,108 115,102 110,102 C 90,102 75,95 68,105 Z" fill="#4a3b32" />
                    <path d="M 40,65 C 30,85 30,110 35,115 C 40,120 70,120 75,110 C 80,100 70,75 60,65 C 55,60 45,60 40,65 Z" fill="#f4eee1" />
                    <path d="M 55,65 C 65,75 75,90 70,105 C 65,110 60,110 55,105 C 45,90 45,75 55,65 Z" fill="#7a6252" opacity="0.8" />
                    <path d="M 35,90 C 30,100 32,115 35,115 C 40,115 42,110 42,100 Z" fill="#f4eee1" />
                    <path d="M 60,95 C 65,105 75,115 70,115 C 65,115 62,110 60,105 Z" fill="#f4eee1" />
                    <path d="M 42,65 Q 50,68 58,65" stroke="#d68a4a" strokeWidth="2" fill="none" />
                    <path d="M 38,40 C 30,45 32,60 42,65 C 50,68 58,65 62,55 C 65,45 60,35 50,35 C 45,35 40,38 38,40 Z" fill="#f4eee1" />
                    <path d="M 42,42 C 48,38 58,40 60,50 C 62,55 58,62 50,60 C 45,58 42,50 42,42 Z" fill="#4a3b32" />
                    <path d="M 38,45 L 35,25 L 48,38 Z" fill="#3a2b22" />
                    <path d="M 55,35 L 68,28 L 62,45 Z" fill="#3a2b22" />
                    <path d="M 35,48 L 22,45" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" fill="none" />
                    <path d="M 34,52 L 20,52" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" fill="none" />
                  </svg>
                </div>
              </div>
            </NotebookPage>

            {/* Dynamic Pages for Pinned Memories */}
            {chunkedImages.map((chunk, pageIndex) => {
              const isLeftPage = pageIndex % 2 === 0;
              const globalIndexStart = pageIndex * 2;
              
              return (
                <NotebookPage className="book-page" spiral={isLeftPage ? "right" : "left"} key={`memory-page-${pageIndex}`}>
                  <div style={{ padding: '30px 20px', position: 'relative', height: '100%' }}>
                    {pageIndex === 0 && (
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: '#4a3f35', marginBottom: '20px', borderBottom: '2px dashed rgba(0,0,0,0.1)', paddingBottom: '10px' }}>Pinned Memories</h3>
                    )}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', marginTop: pageIndex === 0 ? '0' : '40px', height: '80%', justifyContent: 'center' }}>
                      {chunk.map((img, i) => {
                        const globalIndex = pageIndex;
                        const aestheticSlogans = [
                          "✨ Officially certified & always learning.",
                          "🚀 Another milestone achieved!",
                          "💡 Innovating one project at a time.",
                          "🏆 Hard work turning into reality.",
                          "🌟 Proud of this journey.",
                          "🔥 Turning ideas into impact.",
                          "💻 Code, build, deploy, repeat.",
                          "🎯 Pushing boundaries & exploring new tech.",
                          "🏅 Tech fest memories to cherish.",
                          "🥇 Always building, always growing.",
                          "📜 A small step for a big vision.",
                          "🎖️ Passion meets dedication.",
                          "✨ Making it happen."
                        ];
                        const slogan = aestheticSlogans[globalIndex % aestheticSlogans.length];
                        return (
                          <div className="cert-polaroid" key={img} style={{ rotate: rotations[globalIndex % rotations.length], width: '85%', maxWidth: '500px', background: '#fff', padding: '15px 15px 55px 15px', boxShadow: '0 8px 20px rgba(0,0,0,0.1)', position: 'relative' }}>
                            <span className="push-pin" style={{ top: '8px', left: '50%', transform: 'translateX(-50%)', background: pinColors[globalIndex % pinColors.length] }} />
                            <div style={{ width: '100%', background: '#fafafa', border: '1px solid #eee', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <img src={`/pinned_memories/${encodeURIComponent(img)}`} alt="Memory" style={{ width: '100%', height: 'auto', maxHeight: '600px', objectFit: 'contain', display: 'block' }} />
                            </div>
                            <p style={{ fontFamily: 'var(--font-handwriting)', textAlign: 'center', color: '#544c35', fontSize: '1.05rem', position: 'absolute', bottom: '15px', width: '100%', left: 0, margin: 0, transform: 'rotate(-1deg)', letterSpacing: '0.02em', opacity: 0.9 }}>
                              {slogan}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Add 'Always Remember' note to the last memory page at the bottom */}
                    {pageIndex === chunkedImages.length - 1 && (
                      <div className="corkboard-note lined-paper" style={{ rotate: '1deg', position: 'absolute', bottom: '40px', left: '20px', width: 'calc(100% - 40px)' }}>
                        <span className="paper-tape tape-top-center" style={{ background: '#ffb74d' }} />
                        <h4 style={{ fontFamily: 'var(--font-display)', margin: 0, fontSize: '1.1rem', color: '#4a3f35', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '4px' }}>Always Remember</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0 0', fontFamily: 'var(--font-accent)', fontSize: '0.85rem', color: '#555', lineHeight: '1.8' }}>
                          <li><span style={{ color: '#e05252' }}>♥</span> Be curious</li>
                          <li><span style={{ color: '#e05252' }}>♥</span> Keep learning</li>
                          <li><span style={{ color: '#e05252' }}>♥</span> Stay consistent</li>
                          <li><span style={{ color: '#e05252' }}>♥</span> Enjoy the process</li>
                        </ul>
                      </div>
                    )}
                  </div>
                </NotebookPage>
              );
            })}

            {/* Page N-1: Right Inside Back Cover */}
            <NotebookPage className="book-inside-cover" spiral="left">
              <div style={{ position: 'absolute', inset: 0, background: '#e8e4db', borderLeft: '1px solid rgba(0,0,0,0.05)' }}>
              </div>
            </NotebookPage>

            {/* Page N: Back Cover (Left) */}
            <NotebookPage density="hard" className="book-cover" spiral="right">
              <div style={{ position: 'absolute', inset: 0, background: '#1e3a5f', backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '4px 4px', borderLeft: '8px solid rgba(0,0,0,0.3)', borderRadius: '10px 4px 4px 10px' }}>
                <div style={{ position: 'absolute', bottom: '40px', right: '40px', opacity: 0.2 }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
                </div>
              </div>
            </NotebookPage>

          </HTMLFlipBook>
        </div>

      </div>

      {/* Footer Doodles */}
      <div style={{ marginTop: '3rem', width: '100%', display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap', fontFamily: 'var(--font-display)', color: '#4a3f35', borderTop: '2px dashed rgba(0,0,0,0.1)', paddingTop: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>
          <span>Fueled by Coffee<br/>and Curiosity</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
          <span>Lo-fi beats<br/>& good vibes</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          <span>Building with passion<br/>& purpose</span>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="experience section-shell" id="experience" style={{ position: 'relative', paddingBottom: '6rem' }}>
      <SectionHeader
        eyebrow="work pages / practice"
        title="Work"
        accent="Sketches"
        copy="Internships and professional work from the resume."
        flip
      />

      <div style={{ marginTop: '3rem', width: '100%', display: 'flex', justifyContent: 'center' }}>
        <MacbookExperience />
      </div>

      <p style={{ textAlign: 'center', fontFamily: 'var(--font-handwriting)', color: '#2b3a42', fontSize: '1.2rem', marginTop: '1rem', opacity: 0.8 }}>
        Each sketch is a step forward.
      </p>
    </section>
  );
}

/* ═══ CANVAS BRUSH STROKE SVG ═══ */
function BrushStroke({ className }) {
  return (
    <svg className={`brush-stroke-svg ${className || ''}`} viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M4,20 C20,8 50,32 90,18 C130,4 160,30 200,16 C240,2 270,28 296,20"
        fill="none"
        stroke="currentColor"
        strokeWidth="28"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

/* ═══ PAINT SPLATTER ═══ */
function PaintSplatter({ className, color }) {
  return (
    <svg className={`paint-splatter ${className || ''}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="12" fill={color} opacity="0.7" />
      <circle cx="68" cy="34" r="5" fill={color} opacity="0.5" />
      <circle cx="32" cy="38" r="7" fill={color} opacity="0.45" />
      <circle cx="72" cy="62" r="4" fill={color} opacity="0.4" />
      <circle cx="36" cy="70" r="6" fill={color} opacity="0.5" />
      <ellipse cx="80" cy="48" rx="3" ry="6" fill={color} opacity="0.35" transform="rotate(25 80 48)" />
      <ellipse cx="22" cy="54" rx="2.5" ry="5" fill={color} opacity="0.35" transform="rotate(-15 22 54)" />
      <circle cx="56" cy="22" r="3" fill={color} opacity="0.3" />
      <circle cx="44" cy="82" r="3.5" fill={color} opacity="0.3" />
    </svg>
  );
}

/* ═══ CANVAS TEXTURE OVERLAY ═══ */
function CanvasTexture() {
  return (
    <svg className="canvas-texture-svg" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <filter id="canvas-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
        <feBlend in="SourceGraphic" mode="multiply" />
      </filter>
      <rect width="100%" height="100%" filter="url(#canvas-noise)" opacity="0.08" />
    </svg>
  );
}

/* ═══ CANVAS PAINTING ART ═══ */
function CanvasPaintingArt({ color, accent, index }) {
  const shapes = [
    // Abstract landscape
    <>
      <rect width="180" height="130" fill="#f8f2e6" />
      <ellipse cx="90" cy="90" rx="70" ry="38" fill={color} opacity="0.18" />
      <path d="M10,95 Q45,60 90,72 Q135,84 170,58" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" opacity="0.55" />
      <path d="M0,110 Q50,90 90,100 Q130,110 180,88" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      <circle cx="142" cy="38" r="22" fill={color} opacity="0.14" />
      <circle cx="142" cy="38" r="12" fill={color} opacity="0.22" />
      <path d="M30,75 Q50,55 60,70" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
      <path d="M110,60 Q130,40 145,58" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <rect x="0" y="108" width="180" height="22" fill={color} opacity="0.09" />
    </>,
    // Geometric abstract
    <>
      <rect width="180" height="130" fill="#f0ebe0" />
      <polygon points="90,18 150,105 30,105" fill={color} opacity="0.16" />
      <polygon points="90,28 140,100 40,100" fill="none" stroke={color} strokeWidth="2.5" opacity="0.45" />
      <circle cx="90" cy="65" r="25" fill={accent} opacity="0.13" />
      <line x1="20" y1="115" x2="160" y2="115" stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.3" />
      <circle cx="55" cy="40" r="8" fill={color} opacity="0.22" />
      <circle cx="130" cy="35" r="5" fill={accent} opacity="0.3" />
      <path d="M15,90 Q90,50 165,90" fill="none" stroke={accent} strokeWidth="2" opacity="0.28" />
    </>,
    // Gestural brushstrokes
    <>
      <rect width="180" height="130" fill="#f5efe4" />
      <path d="M15,65 C40,30 80,85 120,45 C150,20 170,60 175,55" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" opacity="0.5" />
      <path d="M10,85 C50,65 90,100 140,75 C160,65 175,78 180,72" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" opacity="0.35" />
      <ellipse cx="88" cy="65" rx="38" ry="22" fill={color} opacity="0.1" />
      <circle cx="155" cy="28" r="14" fill={accent} opacity="0.18" />
      <path d="M5,110 Q90,95 175,110" fill="none" stroke={color} strokeWidth="3" opacity="0.22" />
    </>,
  ];
  return (
    <svg viewBox="0 0 180 130" className="canvas-painting-svg">
      {shapes[index % shapes.length]}
    </svg>
  );
}

function ProjectsSection() {
  const [selected, setSelected] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const current = projects[selected];
  const isDesktopGallery = current?.title !== 'Paripakvata' && current?.title !== 'NagrikAlert';

  const paintColors = [
    '#e8523a', // crimson red
    '#f0a500', // golden amber
    '#3a8fc8', // cobalt blue
    '#5db85d', // viridian green
    '#9b59b6', // purple
    '#e67e22', // burnt sienna
    '#16a085', // teal
    '#c0392b', // deep red
    '#2980b9', // ultramarine
  ];

  const currentColor = paintColors[selected % paintColors.length];

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setSelected((prev) => (prev + 1) % projects.length);
    }, 10000);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section className="projects section-shell" id="projects">
      {/* Canvas Section Header */}
      <div className="canvas-section-header">
        <div className="canvas-title-frame">
          <BrushStroke className="brush-title-bg" />
          <div className="canvas-title-content">
            <p className="canvas-eyebrow">— painted works / studio wall —</p>
            <h2 className="canvas-main-title">
              My <span className="canvas-accent-stroke">Canvas</span>
            </h2>
            <p className="canvas-subtitle">Each project, a painting. Each line of code, a brushstroke.</p>
          </div>
        </div>
        {/* Decorative paint splatters */}
        <PaintSplatter className="splatter-left" color="#e8523a" />
        <PaintSplatter className="splatter-right" color="#3a8fc8" />
        <PaintSplatter className="splatter-top" color="#f0a500" />
      </div>

      <div className="canvas-projects-layout">
        {/* Right: Canvas / Painting Detail (made full width and auto-playing) */}
        <div 
          className="canvas-painting-area" 
          style={{ '--paint-color': currentColor }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Wooden frame top rail */}
          <div className="canvas-wood-rail top" />
          {/* Canvas texture */}
          <CanvasTexture />

          {/* Easel top bar */}
          <div className="easel-top-bar">
            <span className="easel-screw easel-screw-l" />
            <span className="easel-label">Studio Canvas — Work {String(selected + 1).padStart(2, '0')}</span>
            <span className="easel-screw easel-screw-r" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              className="painting-inner"
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -20 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Brush stroke header accent */}
              <div className="paint-header-accent" style={{ color: currentColor }}>
                <BrushStroke className="header-brush" />
              </div>

              {/* Paint splatter decorations */}
              <PaintSplatter className="detail-splatter-tl" color={currentColor} />
              <PaintSplatter className="detail-splatter-br" color={paintColors[(selected + 2) % paintColors.length]} />

              {current.photos && current.photos.length > 0 ? (
                /* ═══ Layout for projects WITH real photos ═══ */
                <div className={`painting-canvas-grid painting-canvas-grid--photos ${isDesktopGallery ? 'painting-canvas-grid--desktop' : ''}`}>
                  {/* Left: Info card */}
                  <motion.div
                    className="painted-info-card painted-info-fullwidth"
                    initial={{ opacity: 0, x: -24, rotate: -3 }}
                    animate={{ opacity: 1, x: 0, rotate: -0.8 }}
                    transition={{ delay: 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="paint-drip-accent" style={{ background: currentColor }} />
                    <div className="painted-card-header">
                      <span className="painted-num" style={{ color: currentColor }}>{current.number}</span>
                      <div className="painted-badges">
                        <span className="painted-badge" style={{ borderColor: currentColor }}>
                          <Sparkles size={12} /> {current.category}
                        </span>
                        <span className="painted-badge">
                          <MapPin size={12} /> {current.location}
                        </span>
                      </div>
                    </div>
                    <h3 className="painted-title" style={{ '--title-color': currentColor }}>{current.title}</h3>
                    <div className="brush-underline" style={{ color: currentColor }}>
                      <BrushStroke />
                    </div>
                    <p className="painted-summary">{current.summary}</p>
                    {current.links?.length ? (
                      <div className="painted-actions">
                        {current.links.map((link) => (
                          <a key={`${current.title}-${link.label}`} className="painted-action-btn" href={link.url} target="_blank" rel="noreferrer" style={{ '--btn-color': currentColor }}>
                            {link.label} <ArrowUpRight size={14} />
                          </a>
                        ))}
                      </div>
                    ) : null}
                    <div className="painted-columns">
                      <div>
                        <h4 className="painted-h4">What it does</h4>
                        <p>{current.goal}</p>
                      </div>
                      <div>
                        <h4 className="painted-h4">How it was built</h4>
                        <p>{current.approach}</p>
                      </div>
                    </div>
                    <div className="painted-info-bottom-row">
                      <div>
                        <h4 className="painted-h4 mt">Highlights</h4>
                        <ul className="painted-list">
                          {current.features.map((feature) => (
                            <li key={feature} style={{ '--bullet-color': currentColor }}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="painted-h4 mt">My role</h4>
                        <ul className="painted-list compact">
                          {current.role.map((r) => (
                            <li key={r} style={{ '--bullet-color': currentColor }}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="painted-tags">
                      {current.tags.map((tag) => (
                        <span key={tag} className="painted-tag" style={{ '--tag-color': currentColor }}>{tag}</span>
                      ))}
                    </div>
                    {/* Dynamic Quote Sticky Note for very tall galleries (e.g. NagrikAlert) */}
                    {current.photos && current.photos.length > 6 && (
                      <div className="corkboard-note sticky-yellow" style={{ 
                        marginTop: '2.5rem', 
                        rotate: '-1.5deg', 
                        width: '90%', 
                        marginLeft: 'auto',
                        marginRight: 'auto',
                        boxShadow: '0 8px 16px rgba(0,0,0,0.06)'
                      }}>
                        <span className="paper-tape tape-top-center" style={{ background: 'rgba(255, 139, 153, 0.85)' }} />
                        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: '#544c35', textAlign: 'center', margin: '0.8rem 0 0.2rem' }}>
                          {current.title === 'NagrikAlert' ? (
                            "\"Every emergency reported and verified is a step toward a safer, more resilient community.\" ✦"
                          ) : (
                            "\"Great things are done by a series of small things brought together.\" — Vincent van Gogh ✦"
                          )}
                        </p>
                      </div>
                    )}

                    {/* Left gallery specifically for NagrikAlert to utilize the empty canvas space */}
                    {current.title === 'NagrikAlert' && (
                      <div className="scrapbook-gallery-wall gallery-mobile-style" style={{ marginTop: '2.5rem' }}>
                        {current.photos.slice(0, 4).map((photo, index) => {
                          const rotations = [-2.5, 1.8, -3, 2];
                          return (
                            <motion.div
                              key={`${current.title}-left-photo-${index}`}
                              className="scrapbook-photo-item"
                              initial={{ opacity: 0, y: 30, scale: 0.85, rotate: index % 2 === 0 ? -6 : 6 }}
                              animate={{ opacity: 1, y: 0, scale: 1, rotate: rotations[index % rotations.length] }}
                              transition={{
                                delay: 0.22 + index * 0.08,
                                duration: 0.5,
                                type: 'spring',
                                stiffness: 180,
                                damping: 16,
                              }}
                            >
                              <div className="scrapbook-photo-card">
                                <span className="scrapbook-washi-tape" style={{ background: index % 2 === 0 ? 'rgba(255, 209, 102, 0.8)' : 'rgba(84, 199, 184, 0.8)' }} />
                                <div className="scrapbook-photo-wrap">
                                  <img
                                    src={photo.src}
                                    alt={photo.caption || `${current.title} screenshot ${index + 1}`}
                                    className="scrapbook-photo-img"
                                    loading="lazy"
                                  />
                                </div>
                                <div className="scrapbook-photo-caption">
                                  <strong>{photo.caption}</strong>
                                  <span>{current.title}</span>
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>

                  {/* Right: Gallery and Decor */}
                  <motion.aside
                    className="gallery-right-col"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.18, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="gallery-header-decor">
                      <div className="painted-logo-placeholder" style={{ '--logo-color': currentColor }}>
                         <CanvasPaintingArt color={currentColor} accent={paintColors[(selected + 1) % paintColors.length]} index={selected + 5} />
                      </div>
                      <div className="painted-sticky-note">
                        {current.title === 'Paripakvata' ? (
                          <>Your health journey,<br/>our priority ❤️</>
                        ) : (
                          <>Crafted with passion,<br/>built for you ❤️</>
                        )}
                      </div>
                    </div>

                    <div className={`scrapbook-gallery-wall ${isDesktopGallery ? 'gallery-desktop-style' : 'gallery-mobile-style'}`}>
                      {(current.title === 'NagrikAlert' ? current.photos.slice(4) : current.photos).map((photo, idx) => {
                      const index = current.title === 'NagrikAlert' ? idx + 4 : idx;
                      const rotations = [-3, 2, -1.5, 3, -2.5, 1.8];
                      return (
                        <motion.div
                          key={`${current.title}-photo-${index}`}
                          className="scrapbook-photo-item"
                          initial={{ opacity: 0, y: 30, scale: 0.85, rotate: index % 2 === 0 ? -8 : 8 }}
                          animate={{ opacity: 1, y: 0, scale: 1, rotate: rotations[index % rotations.length] }}
                          transition={{
                            delay: 0.22 + idx * 0.08,
                            duration: 0.5,
                            type: 'spring',
                            stiffness: 180,
                            damping: 16,
                          }}
                        >
                          <div className="scrapbook-photo-card">
                            <span className="scrapbook-washi-tape" style={{ background: index % 2 === 0 ? 'rgba(255, 209, 102, 0.8)' : 'rgba(84, 199, 184, 0.8)' }} />
                            <div className="scrapbook-photo-wrap">
                              <img
                                src={photo.src}
                                alt={photo.caption || `${current.title} screenshot ${index + 1}`}
                                className="scrapbook-photo-img"
                                loading="lazy"
                              />
                            </div>
                            <div className="scrapbook-photo-caption">
                              <strong>{photo.caption}</strong>
                              <span>{current.title}</span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                    </div>
                    {/* Color swatches palette for shorter galleries to balance empty space */}
                    {current.photos && current.photos.length <= 5 && (
                      <motion.div
                        className="artist-palette-card"
                        style={{ 
                          marginTop: '2rem', 
                          alignSelf: 'center', 
                          width: '90%', 
                          rotate: '1.5deg',
                          boxShadow: '0 8px 24px rgba(94, 67, 41, 0.08)'
                        }}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        <div className="palette-swatches-row">
                          {paintColors.slice(0, 5).map((c, i) => (
                            <span key={i} className="mini-swatch" style={{ background: c, opacity: selected % paintColors.length === i ? 1 : 0.45 }} />
                          ))}
                        </div>
                        <strong>Studio Palette</strong>
                        <p>Colors and assets curated for {current.title}.</p>
                      </motion.div>
                    )}
                  </motion.aside>
                </div>
              ) : (
                /* ═══ Original 2-column layout for projects WITHOUT photos ═══ */
                <div className="painting-canvas-grid">
                  {/* Left: Text sheet */}
                  <motion.div
                    className="painted-info-card"
                    initial={{ opacity: 0, x: -24, rotate: -3 }}
                    animate={{ opacity: 1, x: 0, rotate: -0.8 }}
                    transition={{ delay: 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Paint drip accent */}
                    <div className="paint-drip-accent" style={{ background: currentColor }} />

                    <div className="painted-card-header">
                      <span className="painted-num" style={{ color: currentColor }}>{current.number}</span>
                      <div className="painted-badges">
                        <span className="painted-badge" style={{ borderColor: currentColor }}>
                          <Sparkles size={12} /> {current.category}
                        </span>
                        <span className="painted-badge">
                          <MapPin size={12} /> {current.location}
                        </span>
                      </div>
                    </div>

                    <h3 className="painted-title" style={{ '--title-color': currentColor }}>{current.title}</h3>

                    {/* Brush underline */}
                    <div className="brush-underline" style={{ color: currentColor }}>
                      <BrushStroke />
                    </div>

                    <p className="painted-summary">{current.summary}</p>

                    {current.links?.length ? (
                      <div className="painted-actions">
                        {current.links.map((link) => (
                          <a
                            key={`${current.title}-${link.label}`}
                            className="painted-action-btn"
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            style={{ '--btn-color': currentColor }}
                          >
                            {link.label} <ArrowUpRight size={14} />
                          </a>
                        ))}
                      </div>
                    ) : null}

                    <div className="painted-columns">
                      <div>
                        <h4 className="painted-h4">What it does</h4>
                        <p>{current.goal}</p>
                      </div>
                      <div>
                        <h4 className="painted-h4">How it was built</h4>
                        <p>{current.approach}</p>
                      </div>
                    </div>

                    <h4 className="painted-h4 mt">Highlights</h4>
                    <ul className="painted-list">
                      {current.features.map((feature) => (
                        <li key={feature} style={{ '--bullet-color': currentColor }}>{feature}</li>
                      ))}
                    </ul>

                    <h4 className="painted-h4 mt">My role</h4>
                    <ul className="painted-list compact">
                      {current.role.map((r) => (
                        <li key={r} style={{ '--bullet-color': currentColor }}>{r}</li>
                      ))}
                    </ul>

                    <div className="painted-tags">
                      {current.tags.map((tag) => (
                        <span key={tag} className="painted-tag" style={{ '--tag-color': currentColor }}>{tag}</span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Right: SVG art gallery */}
                  <motion.aside
                    className="canvas-photo-wall"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.18, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {Array.from({ length: current.photoSlots || 2 }).map((_, index) => {
                      const rotations = [-5, 4, -2.5];
                      const frameColors = [currentColor, paintColors[(selected + 1) % paintColors.length], paintColors[(selected + 3) % paintColors.length]];
                      const accentColors = [paintColors[(selected + 2) % paintColors.length], paintColors[(selected + 4) % paintColors.length], paintColors[(selected + 1) % paintColors.length]];

                      return (
                        <motion.div
                          key={`${current.title}-canvas-${index + 1}`}
                          className={`canvas-frame canvas-frame-${(index % 3) + 1}`}
                          style={{ '--frame-color': frameColors[index % 3] }}
                          initial={{ opacity: 0, y: 30, scale: 0.85, rotate: index % 2 === 0 ? -10 : 10 }}
                          animate={{ opacity: 1, y: 0, scale: 1, rotate: rotations[index % 3] }}
                          transition={{
                            delay: 0.22 + index * 0.12,
                            duration: 0.45,
                            type: 'spring',
                            stiffness: 180,
                            damping: 16,
                          }}
                        >
                          {/* Hanging wire */}
                          <div className="frame-wire" />
                          {/* Outer thick frame */}
                          <div className="frame-outer" style={{ borderColor: frameColors[index % 3] }}>
                            {/* Inner matte */}
                            <div className="frame-matte">
                              {/* Canvas linen texture */}
                              <div className="canvas-linen-bg" />
                              {/* Painted artwork */}
                              <CanvasPaintingArt
                                color={frameColors[index % 3]}
                                accent={accentColors[index % 3]}
                                index={index + selected}
                              />
                            </div>
                            {/* Label plate */}
                            <div className="frame-label-plate" style={{ borderTopColor: frameColors[index % 3] }}>
                              <strong>Work {String(index + 1).padStart(2, '0')}</strong>
                              <span>{current.title}</span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}

                    {/* Color swatches palette */}
                    <motion.div
                      className="artist-palette-card"
                      initial={{ opacity: 0, y: 20, rotate: 6 }}
                      animate={{ opacity: 1, y: 0, rotate: 3 }}
                      transition={{ delay: 0.5, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="palette-swatches-row">
                        {paintColors.slice(0, 5).map((c, i) => (
                          <span key={i} className="mini-swatch" style={{ background: c, opacity: selected % paintColors.length === i ? 1 : 0.38 }} />
                        ))}
                      </div>
                      <strong>Studio Palette</strong>
                      <p>Each color tells a different story.</p>
                    </motion.div>
                  </motion.aside>
                </div>
              )}

              {/* Dot indicators styled as artistic paint drops/dots */}
              <div className="canvas-dots-indicator">
                {projects.map((p, i) => (
                  <button
                    key={p.number}
                    type="button"
                    onClick={() => setSelected(i)}
                    className={`canvas-dot-btn ${selected === i ? 'active' : ''}`}
                    style={{ '--dot-color': paintColors[i % paintColors.length] }}
                    aria-label={`Go to project ${p.title}`}
                  />
                ))}
              </div>
{/* Canvas bottom signature */}
              <div className="canvas-signature">
                <span className="sig-line" style={{ background: currentColor }} />
                <span className="sig-text">painted by Vedaant · {current.number}/{String(projects.length).padStart(2,'0')}</span>
                <span className="sig-line" style={{ background: currentColor }} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function SidePhotoViewer({ activePhoto, onClose, onPrev, onNext }) {
  if (!activePhoto) return null;

  return (
    <motion.div
      className="side-viewer-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="side-viewer-panel"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()} // prevent overlay close
      >
        <button className="side-viewer-close" onClick={onClose} aria-label="Close viewer">
          <X size={20} />
        </button>

        <div className="side-viewer-content">
          <motion.div
            key={activePhoto.src}
            className="side-viewer-polaroid"
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            exit={{ opacity: 0, scale: 0.9, rotate: -3 }}
            transition={{ duration: 0.3 }}
          >
            <span className="side-viewer-tape" />
            <div className="side-viewer-img-wrap">
              <img src={activePhoto.src} alt={activePhoto.caption} />
            </div>
            <p className="side-viewer-caption">{activePhoto.caption}</p>
          </motion.div>
        </div>

        {activePhoto.total > 1 && (
          <div className="side-viewer-nav">
            <button className="side-viewer-nav-btn" onClick={onPrev} aria-label="Previous image">
              &larr; Prev
            </button>
            <span className="side-viewer-nav-counter">
              {activePhoto.index + 1} / {activePhoto.total}
            </span>
            <button className="side-viewer-nav-btn" onClick={onNext} aria-label="Next image">
              Next &rarr;
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function WinCard({ ach, idx, isExpanded, onToggle, isMobile, color, onSelectPhoto }) {
  const canvasRef = useRef(null);
  // Generate truly random polar coordinates spreading outward from the center
  const generateRandomScatter = (mobileMode) => {
    if (!ach.photos) return [];
    const widthLimit = mobileMode ? 100 : 200;
    const heightLimit = mobileMode ? 60 : 120;

    return ach.photos.map((_, pi) => {
      // Calculate sector angle based on total photos to ensure even distribution, with slight random offset
      const angle = (pi * (360 / ach.photos.length) + (Math.random() - 0.5) * 40) * (Math.PI / 180);
      const minRadius = mobileMode ? 55 : 120;
      const maxRadius = mobileMode ? 100 : 210;
      const radius = minRadius + Math.random() * (maxRadius - minRadius);

      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const rotate = (Math.random() - 0.5) * 28; // between -14 and +14 degrees

      return { x, y, rotate };
    });
  };

  const [scatterPositions, setScatterPositions] = useState(() => generateRandomScatter(isMobile));

  // Regenerate when size layout adjusts
  useEffect(() => {
    setScatterPositions(generateRandomScatter(isMobile));
  }, [isMobile]);

  // Regenerate coordinates in the background when collapsed, so they are ready for the next automatic expand scatter
  useEffect(() => {
    if (!isExpanded) {
      setScatterPositions(generateRandomScatter(isMobile));
    }
  }, [isExpanded]);

  return (
    <motion.div
      key={ach.number}
      className={`win-card ${isExpanded ? 'win-card--expanded' : ''}`}
      style={{ '--win-accent': color }}
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Accent strip */}
      <div className="win-accent-strip" style={{ background: color }} />

      {/* Card header — always visible, clickable */}
      <div
        className="win-card-header"
        onClick={() => onToggle(idx)}
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle(idx);
          }
        }}
      >
        <div className="win-card-left">
          <span className="win-number" style={{ color }}>{ach.number}</span>
          <div>
            <h3 className="win-title">{ach.title}</h3>
            <span className="win-category">{ach.category}</span>
          </div>
        </div>
        <div className="win-card-right">
          {/* Expand indicator */}
          <motion.span
            className="win-expand-icon"
            animate={{ rotate: isExpanded ? 45 : 0 }}
            transition={{ duration: 0.3 }}
          >
            +
          </motion.span>
        </div>
      </div>

      {/* Expanded detail — description text info */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="win-detail-text"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="win-detail-inner-text">
              <p className="win-description">{ach.description}</p>
              <blockquote className="win-quote" style={{ borderColor: color }}>
                <span style={{ color }}>&ldquo;</span> {ach.quote}
              </blockquote>
              {ach.link && (
                <a
                  href={ach.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="win-link-btn"
                  style={{ '--btn-accent-color': color }}
                >
                  <span>{ach.link.label}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Canvas Area (Always visible, houses photo stack that scatters) */}
      <div 
        className="win-canvas-wrapper"
        onClick={() => {
          if (!isExpanded) {
            onToggle(idx);
          } else {
            // Re-scatter randomly on click of the canvas background
            setScatterPositions(generateRandomScatter(isMobile));
          }
        }}
      >
        <div className="win-canvas-linen" />
        <motion.div 
          className="win-photo-canvas"
          animate={{
            height: isExpanded ? (isMobile ? 320 : 440) : (isMobile ? 180 : 240)
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          ref={canvasRef}
        >
          {ach.photos?.map((photo, pi) => {
            const collapsedPositions = [
              { dx: 0, dy: 0, r: -8 },
              { dx: 6, dy: -5, r: 6 },
              { dx: -5, dy: 4, r: -3 },
              { dx: 10, dy: -2, r: 10 },
              { dx: -2, dy: 8, r: -2 }
            ];

            const coll = collapsedPositions[pi % collapsedPositions.length];
            const pos = scatterPositions[pi] || { x: coll.dx, y: coll.dy, rotate: coll.r };

            const targetX = isExpanded ? pos.x : coll.dx;
            const targetY = isExpanded ? pos.y : coll.dy;
            const targetRotate = isExpanded ? pos.rotate : coll.r;

            return (
              <motion.div
                key={`canvas-photo-${ach.number}-${pi}`}
                className={`win-canvas-photo-item ${isExpanded ? 'win-canvas-photo-item--scattered' : ''}`}
                style={{ 
                  zIndex: isExpanded ? undefined : ach.photos.length - pi,
                  pointerEvents: 'auto', // Enable pointer events for click in all states
                }}
                animate={{
                  x: targetX,
                  y: targetY,
                  rotate: targetRotate,
                  scale: isExpanded ? 1.05 : 1,
                }}
                whileHover={isExpanded ? { 
                  scale: 1.15, 
                  zIndex: 20,
                  transition: { duration: 0.2 } 
                } : { 
                  scale: 1.05,
                  zIndex: 10,
                  transition: { duration: 0.2 } 
                }}
                onClick={(e) => {
                  // Prevent photo click from collapsing/expanding card
                  e.stopPropagation();
                  onSelectPhoto(photo, pi, ach.photos);
                }}
                drag={isExpanded}
                dragConstraints={canvasRef}
                dragElastic={0.1}
                transition={{
                  duration: 0.65,
                  type: 'spring',
                  stiffness: 150,
                  damping: 15,
                }}
              >
                <div className="win-photo-polaroid">
                  <span
                    className="win-photo-tape"
                    style={{
                      background:
                        pi % 2 === 0
                          ? 'rgba(255, 209, 102, 0.8)'
                          : 'rgba(84, 199, 184, 0.8)',
                    }}
                  />
                  <div className="win-photo-wrap">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="win-photo-img"
                      loading="lazy"
                    />
                  </div>
                  <span className="win-photo-caption">{photo.caption}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
        {!isExpanded && (
          <div className="win-canvas-prompt">
            <span>Click card to scatter memories</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function AchievementsSection() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);
  const sectionRef = useRef(null);

  const accentColors = ['#e8523a', '#f0a500', '#3a8fc8', '#5db85d', '#9b59b6'];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleToggle = (idx) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  const handleSelectPhoto = (photo, index, photosList) => {
    setActivePhoto({
      src: photo.src,
      caption: photo.caption,
      photos: photosList,
      index: index,
      total: photosList.length
    });
  };

  const handlePrevPhoto = () => {
    if (!activePhoto) return;
    const newIndex = (activePhoto.index - 1 + activePhoto.total) % activePhoto.total;
    setActivePhoto({
      ...activePhoto,
      src: activePhoto.photos[newIndex].src,
      caption: activePhoto.photos[newIndex].caption,
      index: newIndex
    });
  };

  const handleNextPhoto = () => {
    if (!activePhoto) return;
    const newIndex = (activePhoto.index + 1) % activePhoto.total;
    setActivePhoto({
      ...activePhoto,
      src: activePhoto.photos[newIndex].src,
      caption: activePhoto.photos[newIndex].caption,
      index: newIndex
    });
  };

  return (
    <section className="achievements section-shell" id="achievements" ref={sectionRef}>
      <SectionHeader
        eyebrow="trophy wall / wins"
        title="My"
        accent="Wins"
        copy="Click any card to scatter the photos and reveal the details."
        flip
      />

      <div className="wins-stack">
        {achievements.map((ach, idx) => {
          const isExpanded = expandedIndex === idx;
          const color = accentColors[idx % accentColors.length];

          return (
            <WinCard
              key={ach.number}
              ach={ach}
              idx={idx}
              isExpanded={isExpanded}
              onToggle={handleToggle}
              isMobile={isMobile}
              color={color}
              onSelectPhoto={handleSelectPhoto}
            />
          );
        })}
      </div>

      <AnimatePresence>
        {activePhoto && (
          <SidePhotoViewer
            activePhoto={activePhoto}
            onClose={() => setActivePhoto(null)}
            onPrev={handlePrevPhoto}
            onNext={handleNextPhoto}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please fill out all fields.');
      return;
    }
    setErrorMsg('');
    setStatus('sending');

    try {
      await addDoc(collection(db, 'notes'), {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error adding document: ', error);
      setStatus('error');
      setErrorMsg('Failed to pin note. Please try again.');
    }
  };

  return (
    <section className="contact section-shell" id="contact">
      <SectionHeader
        eyebrow="last page / hello"
        title="Send A"
        accent="Note"
        copy="Drop a note on the board and I will get back to you."
      />

      <motion.div
        className="contact-card note-card"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.48 }}
      >
        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="corkboard-note sticky-yellow success-note"
              style={{
                width: '100%',
                maxWidth: '450px',
                margin: '2rem auto',
                padding: '2.5rem 2rem',
                textAlign: 'center',
                boxShadow: '0 12px 24px rgba(94, 67, 41, 0.1)'
              }}
            >
              <span className="paper-tape tape-top-center" style={{ background: 'rgba(255, 139, 153, 0.85)', width: '80px' }} />
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: '#544c35', margin: '0 0 1rem' }}>
                Note Pinned! ✦
              </h4>
              <p style={{ fontFamily: 'var(--font-accent)', fontSize: '1.1rem', color: '#6a5a45', lineHeight: '1.6', margin: '0 0 1.5rem' }}>
                Thank you so much! Your note has been pinned to the board. I will read it and get back to you soon.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setStatus('idle')}
                style={{ fontSize: '0.9rem', padding: '0.6rem 1.25rem' }}
              >
                Send another note
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="contact-form"
            >
              <p className="body-text" style={{ marginBottom: '1.5rem' }}>
                Project in mind, collaboration idea, or just a friendly hello - drop your note below.
              </p>

              {errorMsg && (
                <div className="contact-error-msg">
                  ⚠️ {errorMsg}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  required
                  disabled={status === 'sending'}
                  className="contact-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. name@example.com"
                  required
                  disabled={status === 'sending'}
                  className="contact-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Your Note</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Sketches, plans, notes..."
                  required
                  disabled={status === 'sending'}
                  className="contact-textarea"
                  rows={4}
                />
              </div>

              <div className="contact-actions" style={{ marginTop: '1.5rem' }}>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary contact-submit-btn"
                >
                  {status === 'sending' ? (
                    <>Pinning Note...</>
                  ) : (
                    <>
                      <Mail size={18} /> Pin Note <ArrowUpRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="social-row" style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px dashed rgba(45, 42, 38, 0.1)' }}>
          <a href={profile.github} className="social-icon" aria-label="GitHub"><Github size={20} /></a>
          <a href={profile.linkedin} className="social-icon" aria-label="LinkedIn"><Linkedin size={20} /></a>
          <a href={profile.instagram} target="_blank" rel="noreferrer" className="social-icon" aria-label="Instagram"><Instagram size={20} /></a>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>&copy; {new Date().getFullYear()} {profile.name} // sketched with care.</span>
    </footer>
  );
}

export default function App() {
  const [introComplete, setIntroComplete] = useState(() => Boolean(window.location.hash));
  const [showResume, setShowResume] = useState(false);
  useActiveSection();

  useEffect(() => {
    if (!introComplete || !window.location.hash) return;
    const id = window.location.hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }
  }, [introComplete]);

  const handleStart = (sectionId) => {
    setIntroComplete(true);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <>
      <SketchBackdrop />
      {!introComplete && <SketchIntro onStart={handleStart} />}
      <Navbar onOpenResume={() => setShowResume(true)} />
      <main>
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <Footer />

      <AnimatePresence>
        {showResume && (
          <motion.div
            className="resume-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowResume(false)}
          >
            <motion.div
              className="resume-modal-panel"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="resume-modal-close" onClick={() => setShowResume(false)} aria-label="Close resume">
                <X size={20} />
              </button>
              <div className="resume-modal-content">
                <iframe
                  src="/Vedaant_Resume.pdf"
                  title="Vedaant Resume"
                  width="100%"
                  height="100%"
                  style={{ border: 'none', borderRadius: '8px' }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


