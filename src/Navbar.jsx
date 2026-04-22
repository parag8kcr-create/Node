import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { path: '/', label: 'HOME', icon: '⬡' },
  { path: '/bollywood', label: 'BOLLYWOOD', icon: '◈' },
  { path: '/hollywood', label: 'HOLLYWOOD', icon: '◉' },
  { path: '/fitness', label: 'FITNESS', icon: '◆' },
  { path: '/food', label: 'FOOD', icon: '◇' },
  { path: '/technology', label: 'TECHNOLOGY', icon: '⬢' },
];

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [glitching, setGlitching] = useState(false);
  const [scanLine, setScanLine] = useState(0);
  const glitchRef = useRef(null);

  // Periodic glitch effect on logo
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 300);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Animated scan line
  useEffect(() => {
    let frame;
    let pos = 0;
    const animate = () => {
      pos = (pos + 0.4) % 100;
      setScanLine(pos);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Orbitron:wght@400;700;900&display=swap');

        :root {
          --neon-cyan: #00f5ff;
          --neon-pink: #ff006e;
          --neon-yellow: #f5e642;
          --dark-bg: #030712;
          --panel-bg: rgba(0, 10, 20, 0.95);
          --grid-color: rgba(0, 245, 255, 0.06);
          --border-glow: rgba(0, 245, 255, 0.4);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: var(--dark-bg);
          font-family: 'Share Tech Mono', monospace;
        }

        .cyber-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: var(--panel-bg);
          border-bottom: 1px solid var(--border-glow);
          box-shadow:
            0 0 20px rgba(0, 245, 255, 0.15),
            0 0 60px rgba(0, 245, 255, 0.05),
            inset 0 -1px 0 rgba(255, 0, 110, 0.3);
          overflow: hidden;
          backdrop-filter: blur(12px);
        }

        /* Grid background */
        .cyber-nav::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(var(--grid-color) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-color) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
        }

        /* Scan line */
        .scan-line {
          position: absolute;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(0,245,255,0.4), transparent);
          pointer-events: none;
          z-index: 10;
          transition: top 0.016s linear;
        }

        .nav-inner {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 28px;
          height: 64px;
          max-width: 1400px;
          margin: 0 auto;
        }

        /* === LOGO === */
        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          position: relative;
          flex-shrink: 0;
        }

        .logo-hex {
          width: 36px;
          height: 36px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-hex svg {
          width: 100%;
          height: 100%;
          filter: drop-shadow(0 0 6px var(--neon-cyan));
          animation: hexPulse 2s ease-in-out infinite;
        }

        @keyframes hexPulse {
          0%, 100% { filter: drop-shadow(0 0 4px var(--neon-cyan)); }
          50% { filter: drop-shadow(0 0 12px var(--neon-cyan)) drop-shadow(0 0 20px var(--neon-cyan)); }
        }

        .logo-text {
          font-family: 'Orbitron', monospace;
          font-weight: 900;
          font-size: 18px;
          letter-spacing: 3px;
          color: var(--neon-cyan);
          text-shadow:
            0 0 10px var(--neon-cyan),
            0 0 30px rgba(0,245,255,0.4);
          position: relative;
        }

        .logo-text.glitch {
          animation: glitch 0.3s steps(2) forwards;
        }

        @keyframes glitch {
          0%   { clip-path: inset(0 0 80% 0); transform: translate(-3px, 0); color: var(--neon-pink); }
          25%  { clip-path: inset(60% 0 0 0); transform: translate(3px, 0); }
          50%  { clip-path: inset(30% 0 50% 0); transform: translate(-2px, 0); color: var(--neon-yellow); }
          75%  { clip-path: inset(0); transform: translate(0); }
          100% { clip-path: inset(0); transform: translate(0); color: var(--neon-cyan); }
        }

        .logo-sub {
          position: absolute;
          bottom: -2px;
          left: 46px;
          font-size: 8px;
          letter-spacing: 4px;
          color: var(--neon-pink);
          opacity: 0.7;
          font-family: 'Share Tech Mono', monospace;
        }

        /* === NAV LINKS === */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2px;
          list-style: none;
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          text-decoration: none;
          font-family: 'Share Tech Mono', monospace;
          font-size: 11px;
          letter-spacing: 2px;
          color: rgba(0, 245, 255, 0.55);
          transition: color 0.2s;
          position: relative;
          clip-path: polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%);
        }

        .nav-link .nav-icon {
          font-size: 10px;
          opacity: 0.6;
          transition: opacity 0.2s, transform 0.2s;
        }

        .nav-link:hover,
        .nav-link.active {
          color: var(--neon-cyan);
          background: rgba(0, 245, 255, 0.06);
        }

        .nav-link:hover .nav-icon,
        .nav-link.active .nav-icon {
          opacity: 1;
          transform: scale(1.2) rotate(30deg);
          color: var(--neon-yellow);
        }

        /* Bottom bar on active/hover */
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 14px;
          right: 14px;
          height: 2px;
          background: var(--neon-cyan);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
          box-shadow: 0 0 8px var(--neon-cyan);
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          transform: scaleX(1);
        }

        .nav-link.active {
          color: var(--neon-yellow);
          text-shadow: 0 0 10px var(--neon-yellow);
        }

        .nav-link.active::after {
          background: var(--neon-yellow);
          box-shadow: 0 0 8px var(--neon-yellow);
        }

        /* Corner accent on active */
        .nav-link.active::before {
          content: '';
          position: absolute;
          top: 4px;
          right: 4px;
          width: 4px;
          height: 4px;
          background: var(--neon-pink);
          box-shadow: 0 0 6px var(--neon-pink);
        }

        /* === STATUS BAR === */
        .status-bar {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-shrink: 0;
        }

        .status-dot {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 10px;
          color: rgba(0,245,255,0.5);
          letter-spacing: 1px;
        }

        .status-dot span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #00ff88;
          box-shadow: 0 0 8px #00ff88;
          animation: blink 1.5s ease-in-out infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }

        .sys-time {
          font-size: 10px;
          color: rgba(0,245,255,0.4);
          letter-spacing: 1px;
          font-variant-numeric: tabular-nums;
        }

        /* === HAMBURGER === */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 8px;
          background: transparent;
          border: 1px solid rgba(0,245,255,0.2);
          clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
        }

        .hamburger .bar {
          width: 22px;
          height: 2px;
          background: var(--neon-cyan);
          box-shadow: 0 0 6px var(--neon-cyan);
          transition: transform 0.3s, opacity 0.3s;
        }

        .hamburger.open .bar:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hamburger.open .bar:nth-child(2) { opacity: 0; }
        .hamburger.open .bar:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* === MOBILE MENU === */
        .mobile-menu {
          display: none;
          flex-direction: column;
          background: var(--panel-bg);
          border-top: 1px solid rgba(0,245,255,0.15);
          border-bottom: 1px solid rgba(255,0,110,0.2);
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .mobile-menu.open {
          max-height: 500px;
        }

        .mobile-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 28px;
          text-decoration: none;
          font-family: 'Share Tech Mono', monospace;
          font-size: 12px;
          letter-spacing: 3px;
          color: rgba(0,245,255,0.5);
          border-left: 2px solid transparent;
          transition: all 0.2s;
        }

        .mobile-link:hover,
        .mobile-link.active {
          color: var(--neon-cyan);
          border-left-color: var(--neon-cyan);
          background: rgba(0,245,255,0.04);
          padding-left: 36px;
        }

        .mobile-link.active {
          color: var(--neon-yellow);
          border-left-color: var(--neon-yellow);
          text-shadow: 0 0 10px var(--neon-yellow);
        }

        .mobile-link .m-icon {
          font-size: 14px;
          color: var(--neon-pink);
        }

        /* Bottom ticker */
        .ticker-bar {
          height: 20px;
          background: rgba(255,0,110,0.08);
          border-top: 1px solid rgba(255,0,110,0.2);
          display: flex;
          align-items: center;
          overflow: hidden;
          position: relative;
        }

        .ticker-content {
          display: flex;
          white-space: nowrap;
          animation: ticker 20s linear infinite;
          font-size: 9px;
          letter-spacing: 2px;
          color: rgba(255,0,110,0.6);
        }

        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* Corner decorators */
        .corner-tl, .corner-br {
          position: absolute;
          width: 8px;
          height: 8px;
          pointer-events: none;
        }

        .corner-tl {
          top: 0; left: 0;
          border-top: 2px solid var(--neon-cyan);
          border-left: 2px solid var(--neon-cyan);
          box-shadow: -2px -2px 8px rgba(0,245,255,0.3);
        }

        .corner-br {
          bottom: 20px; right: 0;
          border-bottom: 2px solid var(--neon-pink);
          border-right: 2px solid var(--neon-pink);
          box-shadow: 2px 2px 8px rgba(255,0,110,0.3);
        }

        @media (max-width: 900px) {
          .nav-links { display: none; }
          .status-bar { display: none; }
          .hamburger { display: flex; }
          .mobile-menu { display: flex; }
        }
      `}</style>

      <nav className="cyber-nav">
        {/* Animated scan line */}
        <div className="scan-line" style={{ top: `${scanLine}%` }} />

        {/* Corner decorators */}
        <div className="corner-tl" />
        <div className="corner-br" />

        <div className="nav-inner">
          {/* Logo */}
          <Link to="/" className="logo">
            <div className="logo-hex">
              <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon
                  points="18,2 33,10 33,26 18,34 3,26 3,10"
                  stroke="#00f5ff"
                  strokeWidth="1.5"
                  fill="rgba(0,245,255,0.07)"
                />
                <polygon
                  points="18,8 28,14 28,22 18,28 8,22 8,14"
                  stroke="#ff006e"
                  strokeWidth="1"
                  fill="none"
                  opacity="0.5"
                />
                <circle cx="18" cy="18" r="3" fill="#00f5ff" opacity="0.9" />
              </svg>
            </div>
            <div style={{ position: 'relative' }}>
              <div
                ref={glitchRef}
                className={`logo-text ${glitching ? 'glitch' : ''}`}
              >
                NETBLOG
              </div>
              <div className="logo-sub">v2.0.7</div>
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="nav-links">
            {navLinks.map(({ path, label, icon }) => (
              <li key={path} className="nav-item">
                <Link
                  to={path}
                  className={`nav-link ${location.pathname === path ? 'active' : ''}`}
                >
                  <span className="nav-icon">{icon}</span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Status + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div className="status-bar">
              <div className="status-dot">
                <span /> LIVE
              </div>
              <div className="sys-time">
                <SysTime />
              </div>
            </div>

            <button
              className={`hamburger ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
            >
              <div className="bar" />
              <div className="bar" />
              <div className="bar" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(({ path, label, icon }) => (
            <Link
              key={path}
              to={path}
              className={`mobile-link ${location.pathname === path ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="m-icon">{icon}</span>
              {label}
            </Link>
          ))}
        </div>

        {/* Ticker */}
        <div className="ticker-bar">
          <div className="ticker-content">
            {Array(2).fill(null).map((_, i) => (
              <span key={i}>
                &nbsp;◈ BOLLYWOOD &nbsp;·&nbsp; ◉ HOLLYWOOD &nbsp;·&nbsp; ◆ FITNESS &nbsp;·&nbsp; ◇ FOOD &nbsp;·&nbsp;
                ⬢ TECHNOLOGY &nbsp;·&nbsp; ⬡ HOME &nbsp;·&nbsp; SYSTEM ONLINE &nbsp;·&nbsp; NEURAL NET ACTIVE &nbsp;·&nbsp;
              </span>
            ))}
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div style={{ height: '84px' }} />
    </>
  );
}

function SysTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);
  return <>{time}</>;
}