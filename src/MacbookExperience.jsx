import React, { useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { experience } from './data/portfolio.js';

export default function MacbookExperience() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const item = experience[activeIdx];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="clipboard-scene">
      <Tilt
        tiltEnable={!isMobile}
        tiltMaxAngleX={isMobile ? 0 : 6}
        tiltMaxAngleY={isMobile ? 0 : 5}
        perspective={1800}
        scale={isMobile ? 1 : 1.02}
        transitionSpeed={2500}
        gyroscope={!isMobile}
        glareEnable={!isMobile}
        glareMaxOpacity={0.06}
        glareColor="#ffffff"
        glarePosition="top"
        className="clipboard-tilt"
      >
        <div className="clipboard-board">
          {/* ─── Metal Clip ─── */}
          <div className="clip-metal">
            <div className="clip-arm">
              <div className="clip-hinge"></div>
            </div>
          </div>

          {/* ─── Paper Stack (slight offset for depth) ─── */}
          <div className="clip-paper-stack">
            <div className="clip-paper-back"></div>
            <div className="clip-paper-mid"></div>
          </div>

          {/* ─── Top Paper (main content) ─── */}
          <div className="clip-paper">
            {/* Decorative tape */}
            <div className="clip-tape clip-tape-tl"></div>
            <div className="clip-tape clip-tape-tr"></div>

            {/* Header with tabs */}
            <div className="clip-header">
              <div className="clip-header-left">
                <span className="clip-eyebrow">internship log</span>
                <h3 className="clip-page-title">Work Experience</h3>
              </div>
              <div className="clip-page-num">
                {String(activeIdx + 1).padStart(2, '0')} / {String(experience.length).padStart(2, '0')}
              </div>
            </div>

            {/* Horizontal rule doodle */}
            <div className="clip-divider">
              <svg width="100%" height="8" viewBox="0 0 400 8" preserveAspectRatio="none">
                <path d="M0,4 Q20,0 40,4 T80,4 T120,4 T160,4 T200,4 T240,4 T280,4 T320,4 T360,4 T400,4" 
                  fill="none" stroke="#d4a373" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
              </svg>
            </div>

            {/* ─── Card Content ─── */}
            <div className="clip-content" key={activeIdx}>
              {/* Role badge */}
              <div className="clip-role-badge">
                <span className="clip-number">{item.number}</span>
                <span className="clip-type">{activeIdx === 1 ? 'Professional Work' : 'Internship'}</span>
              </div>

              <h2 className="clip-role">{item.role}</h2>
              
              <div className="clip-org-row">
                <span className="clip-org">{item.organization}</span>
                <span className="clip-duration">{item.duration}</span>
              </div>

              {/* Summary */}
              {item.summary && (
                <p className="clip-summary">{item.summary}</p>
              )}

              {/* Highlights */}
              <div className="clip-highlights-box">
                <span className="clip-highlights-label">✎ Key Highlights</span>
                <ul className="clip-highlights">
                  {item.highlights.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>

              {/* Certificate image */}
              {item.image && (
                <div className="clip-cert-wrap">
                  <div className="clip-cert-tape"></div>
                  <img src={item.image} alt={item.role} className="clip-cert-img" />
                </div>
              )}
            </div>

            {/* ─── Bottom navigation ─── */}
            <div className="clip-nav">
              {experience.map((exp, i) => (
                <button
                  key={i}
                  className={`clip-nav-btn ${activeIdx === i ? 'active' : ''}`}
                  onClick={() => setActiveIdx(i)}
                >
                  <span className="clip-nav-dot"></span>
                  <span className="clip-nav-label">{exp.organization.split(' - ')[0]}</span>
                </button>
              ))}
            </div>

            {/* Doodle corner decorations */}
            <svg className="clip-doodle-bl" width="60" height="60" viewBox="0 0 60 60" fill="none">
              <path d="M5,55 Q15,45 10,30 Q5,15 20,10 Q35,5 45,15" stroke="#d4a373" strokeWidth="2" strokeLinecap="round" opacity="0.3"/>
              <circle cx="48" cy="18" r="3" fill="#d4a373" opacity="0.3"/>
            </svg>
            <svg className="clip-doodle-tr" width="50" height="50" viewBox="0 0 50 50" fill="none">
              <path d="M45,45 L30,30 M35,45 L45,35" stroke="#d4a373" strokeWidth="2" strokeLinecap="round" opacity="0.2"/>
              <circle cx="25" cy="25" r="8" stroke="#d4a373" strokeWidth="1.5" fill="none" opacity="0.15"/>
            </svg>
          </div>
        </div>
      </Tilt>

      <p className="clipboard-hint">✦ Hover to tilt • Click tabs to switch ✦</p>
    </div>
  );
}
