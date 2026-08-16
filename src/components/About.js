import React, { useEffect, useRef } from 'react';

const STATS = [
  {
    icon: 'fas fa-briefcase',
    number: 'Current',
    label: 'Data Analyst Intern at LEVRA',
  },
  {
    icon: 'fas fa-graduation-cap',
    number: 'MSc',
    label: 'Business & Data Analytics, completing 2026',
  },
  {
    icon: 'fas fa-calendar-check',
    number: '13 Sep',
    label: 'Available for full-time work from 13 September 2026',
  },
];

function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const targets = el.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about section" id="about" ref={sectionRef}>
      <div className="container">
        <p className="section-eyebrow fade-up">About Me</p>
        <h2 className="section-title fade-up fade-up-d1">
          Analytical thinking.<br />Practical delivery.
        </h2>

        <div className="about-grid">
          <div className="about-text fade-up fade-up-d2">
            <p>
              I&apos;m Sahil, a <strong>Data Analyst Intern at LEVRA</strong> and an MSc Business
              &amp; Data Analytics candidate at Ravensbourne University London. I use Python,
              SQL and clear visual communication to turn raw data into work that people can use.
            </p>
            <p>
              My LEVRA internship has strengthened how I approach data quality, analysis and
              stakeholder-ready outputs. I also build public projects to practise explainable
              machine learning, APIs and full-stack development.
            </p>
            <p>
              Before moving to London, I completed a B.Tech in Information Technology at
              <strong> P.P. Savani University</strong> with a CGPA of 8.13/10. That foundation in
              programming, databases and computer systems supports the way I solve data problems today.
            </p>
          </div>

          <div className="stats-col">
            {STATS.map((s, i) => (
              <div className={`stat-card fade-up fade-up-d${i + 2}`} key={i}>
                <div className="stat-icon">
                  <i className={s.icon} aria-hidden="true"></i>
                </div>
                <div>
                  <div className="stat-number">{s.number}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
