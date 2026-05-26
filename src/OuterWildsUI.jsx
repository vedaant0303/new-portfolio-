import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ═══ AUDIO PLAYER ═══ */
export function AudioPlayer() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // A nice ambient space hum
    const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/03/10/audio_c8c8a73467.mp3?filename=space-ambience-101416.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
    setPlaying(!playing);
  };

  return (
    <button className="audio-toggle" onClick={toggle} title="Toggle Ambience">
      {playing ? '🔊' : '🔇'}
    </button>
  );
}

/* ═══ 22-MINUTE LOOP TIMER ═══ */
export function LoopTimer() {
  const LOOP = 22 * 60;
  const [sec, setSec] = useState(LOOP);

  useEffect(() => {
    const id = setInterval(() => setSec(s => s <= 0 ? LOOP : s - 1), 1000);
    return () => clearInterval(id);
  }, []);

  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  const pct = ((LOOP - sec) / LOOP) * 100;
  const isWarning = sec < 120;

  return (
    <div className={`hud-timer ${isWarning ? 'warning' : ''}`}>
      <svg width="48" height="48" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(77,208,225,0.15)" strokeWidth="2" />
        <circle cx="24" cy="24" r="20" fill="none"
          stroke={isWarning ? '#ff4444' : '#4dd0e1'}
          strokeWidth="2" strokeDasharray={`${125.6}`}
          strokeDashoffset={125.6 - (125.6 * pct / 100)}
          strokeLinecap="round"
          style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke 0.5s' }} />
        {isWarning && <circle cx="24" cy="24" r="5" fill="#ff4444" className="sun-core pulse-anim" />}
      </svg>
      <div className="timer-text">
        <span className="timer-label">LOOP</span>
        <span className="timer-val">{m}:{s}</span>
      </div>
    </div>
  );
}

/* ═══ HUD OVERLAY ═══ */
export function HUDOverlay() {
  const [o2] = useState(92);
  const [fuel] = useState(78);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handler = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div className="hud-overlay">
      {/* Left gauges */}
      <div className="hud-left">
        <div className="hud-gauge">
          <span className="gauge-label">O₂</span>
          <div className="gauge-bar"><div className="gauge-fill o2" style={{ height: `${o2}%` }} /></div>
          <span className="gauge-val">{o2}%</span>
        </div>
        <div className="hud-gauge">
          <span className="gauge-label">FUEL</span>
          <div className="gauge-bar"><div className="gauge-fill fuel" style={{ height: `${fuel}%` }} /></div>
          <span className="gauge-val">{fuel}%</span>
        </div>
      </div>

      {/* Right - timer + scroll depth */}
      <div className="hud-right">
        <LoopTimer />
        <div className="hud-depth">
          <span className="gauge-label">DEPTH</span>
          <div className="gauge-bar horizontal"><div className="gauge-fill depth" style={{ width: `${scrollPct}%` }} /></div>
        </div>
      </div>

      {/* Bottom center - suit status */}
      <div className="hud-bottom">
        <div className="suit-indicator">
          <span className="suit-dot active" /><span>SUIT OK</span>
        </div>
        <div className="suit-indicator">
          <span className="suit-dot active" /><span>TRANSLATOR</span>
        </div>
        <div className="suit-indicator">
          <span className="suit-dot active" /><span>SIGNALSCOPE</span>
        </div>
      </div>
    </div>
  );
}

/* ═══ SIGNALSCOPE WAVEFORM ═══ */
export function GameViewOverlay({ activeSection }) {
  const labels = {
    about: 'TIMBER HEARTH / PILOT PROFILE',
    skills: 'SHIP LOG / TOOLS DISCOVERED',
    experience: 'FIELD MISSIONS / PROFESSIONAL WORK',
    projects: 'EXPEDITION LOG / PROJECT SIGNALS',
    achievements: 'RUMOR MAP / DISCOVERIES',
    contact: 'DEEP SPACE TRANSMISSION',
  };

  return (
    <div className="game-view-overlay" aria-hidden="true">
      <div className="cockpit-arch cockpit-left" />
      <div className="cockpit-arch cockpit-right" />
      <div className="reticle">
        <span className="reticle-ring" />
        <span className="reticle-h" />
        <span className="reticle-v" />
      </div>
      <div className="mission-toast">
        <span>LOCKED SIGNAL</span>
        <strong>{labels[activeSection] || labels.about}</strong>
      </div>
      <div className="thruster-readout">
        <span className="thruster-flame" />
        <div>
          <span>JETPACK</span>
          <strong>LOW THRUST</strong>
        </div>
      </div>
    </div>
  );
}

export function Signalscope() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frame;

    function draw(t) {
      const w = canvas.width = canvas.offsetWidth * 2;
      const h = canvas.height = canvas.offsetHeight * 2;
      ctx.clearRect(0, 0, w, h);

      // Draw multiple frequency waves
      const waves = [
        { freq: 0.02, amp: 0.35, speed: 1.5, color: '#ff6b35', width: 2.5 },
        { freq: 0.035, amp: 0.2, speed: 2.2, color: '#4dd0e1', width: 1.5 },
        { freq: 0.05, amp: 0.12, speed: 3, color: '#aa66ff', width: 1 },
      ];

      for (const wave of waves) {
        ctx.beginPath();
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = wave.width;
        ctx.shadowBlur = 8;
        ctx.shadowColor = wave.color;

        for (let x = 0; x < w; x++) {
          const y = h / 2 + Math.sin(x * wave.freq + t * 0.001 * wave.speed) * h * wave.amp
            + Math.sin(x * wave.freq * 2.3 + t * 0.0008) * h * wave.amp * 0.3;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Center frequency indicator
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255, 107, 53, 0.6)';
      ctx.fillRect(w / 2 - 1, 0, 2, h);

      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="signalscope">
      <div className="signal-header">
        <span className="signal-icon">📡</span>
        <span className="signal-label">SIGNALSCOPE — FREQUENCY LOCKED</span>
      </div>
      <canvas ref={canvasRef} className="signal-canvas" />
      <div className="signal-freq">
        <span>OUTER WILDS VENTURES</span>
        <span className="freq-num">14.52 Hz</span>
      </div>
    </div>
  );
}

/* ═══ NOMAI SPIRAL DIVIDER ═══ */
export function NomaiSpiral({ flip }) {
  return (
    <div className={`nomai-spiral ${flip ? 'flip' : ''}`}>
      <svg viewBox="0 0 400 80" className="spiral-svg">
        <path d="M20,40 Q60,10 100,40 Q140,70 180,40 Q220,10 260,40 Q300,70 340,40 Q360,25 380,40"
          fill="none" stroke="url(#spiralGrad)" strokeWidth="1.5" strokeLinecap="round"
          className="spiral-path" />
        {/* Branch lines */}
        <path d="M100,40 Q110,20 130,15" fill="none" stroke="#4dd0e1" strokeWidth="1" opacity="0.4" className="spiral-branch" />
        <path d="M180,40 Q190,60 210,65" fill="none" stroke="#4dd0e1" strokeWidth="1" opacity="0.4" className="spiral-branch" />
        <path d="M260,40 Q270,18 290,12" fill="none" stroke="#4dd0e1" strokeWidth="1" opacity="0.4" className="spiral-branch" />
        {/* Dots at branch points */}
        <circle cx="100" cy="40" r="3" fill="#4dd0e1" opacity="0.6" className="spiral-dot" />
        <circle cx="180" cy="40" r="3" fill="#4dd0e1" opacity="0.6" className="spiral-dot" />
        <circle cx="260" cy="40" r="3" fill="#4dd0e1" opacity="0.6" className="spiral-dot" />
        <defs>
          <linearGradient id="spiralGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4dd0e1" stopOpacity="0" />
            <stop offset="20%" stopColor="#4dd0e1" stopOpacity="0.6" />
            <stop offset="80%" stopColor="#4dd0e1" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#4dd0e1" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/* ═══ MAIN MENU SCREEN ═══ */
export function MainMenu({ onStart }) {
  const [fading, setFading] = useState(false);

  const handleSelect = (sectionId) => {
    setFading(true);
    setTimeout(() => {
      onStart(sectionId);
    }, 1200); // Fade out duration
  };

  return (
    <AnimatePresence>
      {!fading && (
        <motion.div className="main-menu-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}>

          {/* Image Background overlay handled by CSS */}


          {/* Menu Content */}
          <div className="menu-content">
            <h1 className="menu-title">
              <div className="title-top">
                <span className="title-logo-dot"></span> V E D A A N T
              </div>
              <div className="title-bottom">PORTFOLIO</div>
            </h1>

            <div className="menu-divider" />

            <ul className="menu-options">
              <li><button onClick={() => handleSelect('about')}>RESUME EXPEDITION</button></li>
              <li><button onClick={() => handleSelect('skills')}>NEW EXPEDITION</button></li>
              <li><button onClick={() => handleSelect('projects')}>PAST EXPEDITIONS</button></li>
              <li><button onClick={() => handleSelect('achievements')}>VIEW RUMORS</button></li>
              <li><button onClick={() => handleSelect('contact')}>TRANSMIT SIGNAL</button></li>
            </ul>

            <div className="menu-divider" />
            
            <div className="menu-version">v1.0.7</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ═══ RUMOR MAP NAV ═══ */
export function RumorMap({ activeSection }) {
  const [open, setOpen] = useState(false);

  const nodes = [
    { id: 'about', label: 'ABOUT', x: 15, y: 30 },
    { id: 'skills', label: 'SHIP LOG', x: 30, y: 58 },
    { id: 'experience', label: 'MISSIONS', x: 48, y: 28 },
    { id: 'projects', label: 'EXPEDITIONS', x: 63, y: 58 },
    { id: 'achievements', label: 'RUMORS', x: 78, y: 28 },
    { id: 'contact', label: 'SIGNAL', x: 90, y: 30 },
  ];

  const connections = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 2], [1, 3], [2, 4],
  ];

  return (
    <div className="rumor-map-wrapper">
      <button className="rumor-toggle" onClick={() => setOpen(v => !v)}
        title="Rumor Map">
        {open ? '✕' : '🗺️'}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="rumor-map"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.25 }}>
            <div className="rumor-map-title">RUMOR MAP</div>
            <svg viewBox="0 0 100 80" className="rumor-svg">
              {connections.map(([a, b], i) => {
                const na = nodes[a], nb = nodes[b];
                const isActive = activeSection === na.id || activeSection === nb.id;
                return (
                  <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
                    stroke={isActive ? '#ff6b35' : '#4dd0e1'}
                    strokeWidth={isActive ? 0.4 : 0.2}
                    opacity={isActive ? 0.8 : 0.3}
                    className="rumor-line" />
                );
              })}
              {nodes.map((node) => {
                const isActive = activeSection === node.id;
                return (
                  <g key={node.id}>
                    <a href={`#${node.id}`} onClick={() => setOpen(false)}>
                      {isActive && (
                        <circle cx={node.x} cy={node.y} r="4"
                          fill="none" stroke="#ff6b35" strokeWidth="0.3"
                          opacity="0.4" className="rumor-pulse" />
                      )}
                      <circle cx={node.x} cy={node.y} r="2"
                        fill={isActive ? '#ff6b35' : '#1a2744'}
                        stroke={isActive ? '#ff6b35' : '#4dd0e1'}
                        strokeWidth="0.4" className="rumor-node" />
                      <text x={node.x} y={node.y - 5} textAnchor="middle"
                        fill={isActive ? '#ff6b35' : '#4dd0e1'}
                        fontSize="2.8" fontFamily="'Space Mono', monospace"
                        className="rumor-label">
                        {node.label}
                      </text>
                    </a>
                  </g>
                );
              })}
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
