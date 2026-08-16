import React, { useEffect, useRef, useState } from 'react';

/* ─── Typewriter config ─── */
const PHRASES = [
  'cleaning and analysing messy data with Python and SQL',
  'building explainable ranking with XGBoost and SHAP',
  'turning analysis into clear decisions and useful tools',
];
const TYPING_SPEED  = 50;   // ms per character typed
const DELETE_SPEED  = 24;   // ms per character deleted
const PAUSE_FULL    = 2200; // ms to pause when phrase is complete
const PAUSE_EMPTY   = 380;  // ms to pause before typing next phrase

function Hero({ darkMode }) {
  const canvasRef  = useRef(null);
  const [displayed, setDisplayed] = useState('');
  const typeRef    = useRef({ phraseIdx: 0, charIdx: 0, deleting: false });

  /* ─── Canvas particle animation ─── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = Math.min(55, Math.floor((canvas.width * canvas.height) / 18000));
    const particles = Array.from({ length: count }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r:  Math.random() * 1.5 + 0.8,
    }));

    const LINK_DIST = 130;
    const accentRgb = darkMode ? '0,217,200' : '0,168,152';

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentRgb}, 0.35)`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${0.12 * (1 - dist / LINK_DIST)})`;
            ctx.lineWidth   = 0.8;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [darkMode]);

  /* ─── Typewriter loop — self-scheduling, mounts once ─── */
  useEffect(() => {
    let id;

    function tick() {
      const t      = typeRef.current;
      const phrase = PHRASES[t.phraseIdx];

      if (!t.deleting) {
        if (t.charIdx < phrase.length) {
          t.charIdx++;
          setDisplayed(phrase.slice(0, t.charIdx));
          return TYPING_SPEED;
        }
        t.deleting = true;
        return PAUSE_FULL;
      } else {
        if (t.charIdx > 0) {
          t.charIdx--;
          setDisplayed(phrase.slice(0, t.charIdx));
          return DELETE_SPEED;
        }
        t.phraseIdx = (t.phraseIdx + 1) % PHRASES.length;
        t.deleting  = false;
        return PAUSE_EMPTY;
      }
    }

    function schedule() {
      const delay = tick();
      id = setTimeout(schedule, delay);
    }

    id = setTimeout(schedule, PAUSE_EMPTY);
    return () => clearTimeout(id);
  }, []);

  return (
    <section className="hero" id="hero">
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      <div className="hero-inner">
        {/* ── Left — content ── */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true"></span>
            Data Analyst &nbsp;·&nbsp; Python, SQL &nbsp;·&nbsp; London
          </div>

          <h1 className="hero-title">
            I turn <span className="hero-title-accent">complex data</span><br />
            into clear,<br />useful decisions.
          </h1>

          <p className="hero-desc">
            LEVRA Data Analyst Intern and MSc Business &amp; Data Analytics candidate.
            My work includes{' '}
            <span
              className="hero-typed"
              aria-live="polite"
              aria-label={`Currently: ${displayed}`}
            >
              {displayed}
              <span className="typewriter-cursor" aria-hidden="true" />
            </span>
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              See My Projects
              <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
            <a href="#contact" className="btn btn-ghost">Contact Me</a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/Sahil-Lathiya"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="GitHub profile"
            >
              <i className="fab fa-github" aria-hidden="true"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/sahil-lathiya-ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn profile"
            >
              <i className="fab fa-linkedin-in" aria-hidden="true"></i>
            </a>
            <a
              href="https://leetcode.com/u/SD123lathiya/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="LeetCode profile"
            >
              <i className="fas fa-code" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        {/* ── Right — avatar ── */}
        <div className="hero-visual">
          <div className="hero-avatar">
            <img
              src="/profile.jpg"
              alt="Sahil Lathiya"
              className="hero-avatar-img"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
