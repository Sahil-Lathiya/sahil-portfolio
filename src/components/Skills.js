import React, { useEffect, useRef } from 'react';

const SKILL_GROUPS = [
  {
    name: 'Data Analysis',
    icon: 'fas fa-chart-line',
    skills: ['Python', 'SQL', 'Excel', 'Pandas', 'NumPy', 'SciPy', 'Data Cleaning',
             'Exploratory Analysis', 'Matplotlib'],
  },
  {
    name: 'Machine Learning',
    icon: 'fas fa-brain',
    skills: ['Scikit-learn', 'XGBoost', 'SHAP', 'TensorFlow', 'Keras',
             'Model Evaluation', 'Feature Engineering', 'Grad-CAM'],
  },
  {
    name: 'Applications & APIs',
    icon: 'fas fa-code',
    skills: ['FastAPI', 'React', 'JavaScript', 'Node.js', 'Express.js',
             'REST APIs', 'HTML', 'CSS'],
  },
  {
    name: 'Databases',
    icon: 'fas fa-database',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Firebase', 'Supabase',
             'Mongoose', 'SQLAlchemy'],
  },
  {
    name: 'Cloud & DevOps',
    icon: 'fas fa-cloud',
    skills: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'GitHub Actions',
             'DigitalOcean', 'Vercel', 'Render'],
  },
  {
    name: 'Programming Foundation',
    icon: 'fas fa-laptop-code',
    skills: ['Java', 'C', 'C++', 'Data Structures', 'Object-Oriented Programming',
             'Operating Systems', 'Computer Networks'],
  },
];

function Skills() {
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
      { threshold: 0.1 }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills section" id="skills" ref={sectionRef}>
      <div className="container">
        <p className="section-eyebrow fade-up">What I Work With</p>
        <h2 className="section-title fade-up fade-up-d1">Technical Skills</h2>
        <p className="section-sub fade-up fade-up-d2">
          The tools I can explain, use and demonstrate in my work.
        </p>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, i) => (
            <div
              className={`skill-group fade-up fade-up-d${Math.min(i + 1, 5)}`}
              key={group.name}
            >
              <div className="skill-group-name">
                <i className={group.icon} aria-hidden="true" style={{ marginRight: '6px' }}></i>
                {group.name}
              </div>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
