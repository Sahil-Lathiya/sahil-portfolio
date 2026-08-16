import React, { useEffect, useRef } from 'react';

function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return undefined;
    const targets = element.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="education section" id="experience" ref={sectionRef}>
      <div className="container">
        <p className="section-eyebrow fade-up">Experience</p>
        <h2 className="section-title fade-up fade-up-d1">Current Work</h2>
        <p className="section-sub fade-up fade-up-d2">
          Practical analytics work with careful attention to data quality and clear delivery.
        </p>

        <div className="timeline fade-up fade-up-d3">
          <div className="timeline-item">
            <div className="timeline-dot" aria-hidden="true"></div>
            <div className="timeline-period">March 2026 - September 2026</div>
            <div className="timeline-deg">Data Analyst Intern / MSc Industry Project</div>
            <div className="timeline-uni">LEVRA - London, United Kingdom</div>
            <p className="project-desc" style={{ marginTop: '14px', maxWidth: '780px' }}>
              Working with Python-based analytics, data-quality checks and stakeholder-ready
              outputs for a human-skills assessment business. Public descriptions are kept
              intentionally high level to respect client and company confidentiality.
            </p>
            <div className="project-stack" style={{ marginTop: '16px' }}>
              {['Python', 'Pandas', 'Data Quality', 'Analysis', 'Visualisation', 'Git'].map((skill) => (
                <span className="tag" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
