import React, { useEffect, useRef } from 'react';
import Carousel from './Carousel';

/* ─── Project data ─── */
const XAI_IMGS = Array.from({ length: 10 }, (_, i) => `/xai-screenshot${i + 1}.png`);
const PNEUMONIA_IMGS = Array.from({ length: 6 }, (_, i) => `/pneumonia${i + 1}.png`);
const WANDERLUST_IMGS = Array.from({ length: 10 }, (_, i) => `/wonderlust${i + 1}.png`);
const PPSU_IMGS = Array.from({ length: 8 }, (_, i) => `/ppsu${i + 1}.png`);

const FEATURED = {
  num: '01',
  title: 'XAI Recommender',
  date: 'March 2026 - Present',
  live: 'https://www.xairecommender.me/',
  github: 'https://github.com/Sahil-Lathiya/xai-recommender',
  stack: ['XGBoost', 'SHAP', 'GPT-4o-mini', 'FastAPI', 'React', 'Vite',
          'DigitalOcean', 'Supabase', 'Docker', 'JWT', 'Python'],
  desc: `A deployed portfolio demo that explores how a ranking system can show useful reasons alongside each recommendation. The project combines an XGBoost ranker, local SHAP feature attributions, a FastAPI backend and a React interface.`,
  bullets: [
    'Ranks products from eight engineered user and product signals',
    'Uses SHAP when trained artifacts are available and states limitations when they are not',
    'Protects user-specific routes with JWTs, ownership checks and server-side admin roles',
    'Provides three read-only demo personas for a quick recruiter walkthrough',
    'Packages the API with Docker and checks backend and frontend code in CI',
  ],
  carousel: XAI_IMGS,
  stats: [
    { val: '8', key: 'Ranking signals' },
    { val: '3', key: 'Read-only demo personas' },
    { val: 'JWT', key: 'Server-checked user access' },
  ],
};

const STANDARD = [
  {
    num: '02',
    title: 'Pneumonia Classification Study',
    date: 'MSc project · January - April 2026',
    carousel: PNEUMONIA_IMGS,
    carouselContain: true,
    imageAlt: 'Pneumonia detection model results and Grad-CAM visualisation',
    github: 'https://github.com/Sahil-Lathiya/pneumonia_prediction',
    live: null,
    stack: ['TensorFlow', 'Keras', 'ResNet50', 'MobileNetV2', 'Grad-CAM',
            'Python', 'CUDA', 'Scikit-learn', 'Matplotlib'],
    desc: `An academic deep-learning comparison using a public paediatric chest X-ray dataset.
    The repository is presented as a research prototype, not a clinical or diagnostic system.`,
    bullets: [
      'Compared transfer-learning approaches including ResNet50 and MobileNetV2',
      'Used class weighting and image augmentation to address dataset imbalance',
      'Created Grad-CAM visualisations to inspect model attention',
      'Documents dataset limits, reproducibility gaps and non-clinical use clearly',
    ],
    reverse: false,
  },
  {
    num: '03',
    title: 'Wanderlust — Property Rental Platform',
    date: 'Jul 2023 – Nov 2023',
    carousel: WANDERLUST_IMGS,
    imageAlt: 'Wanderlust full-stack rental platform screenshots',
    github: 'https://github.com/Sahil-Lathiya/Wanderlust-Clone',
    live: null,
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'EJS',
            'Bootstrap', 'Passport.js', 'Cloudinary', 'Render', 'Git'],
    desc: `An Airbnb-inspired learning project built with Express, MongoDB and EJS.
    It demonstrates server-rendered CRUD flows, session authentication, image uploads
    and ownership checks. The public code is the primary review link.`,
    bullets: [
      'Listing and review CRUD with Express routes and Mongoose models',
      'Passport.js login and server-side ownership checks for protected actions',
      'Cloudinary-backed image upload flow',
      'Reusable EJS templates with responsive Bootstrap styling',
    ],
    reverse: true,
  },
  {
    num: '04',
    title: 'PPSU College Mobile App',
    date: 'Jan 2024 – May 2024',
    carousel: PPSU_IMGS,
    carouselContain: true,
    imageAlt: 'PPSU College App screenshots showing various screens',
    github: null,
    live: null,
    stack: ['Android SDK', 'Java', 'Firebase Auth', 'Firebase Realtime DB',
            'XML', 'Git', 'Push Notifications'],
    desc: `Academic Android project for sharing university information, materials,
    schedules and announcements between students and faculty.`,
    bullets: [
      'Firebase Authentication — secure sign-up, login, and password reset flow',
      'Firebase Realtime Database — instant updates for events and announcements',
      'Course scheduling module with real-time data synchronisation',
      'In-app messaging and push notification system for college broadcasts',
      'Clean XML UI with Android SDK, following Material Design principles',
      'Separated student and faculty workflows in the app design',
    ],
    reverse: false,
  },
  {
    num: '05',
    title: 'IoT-Based Car Parking System',
    date: 'Jan 2023 – Apr 2023',
    image: '/IOT Project.png',
    imageAlt: 'IoT-based automated car parking system diagram',
    github: null,
    live: null,
    stack: ['IoT Sensors', 'Microcontrollers', 'C/C++', 'Cloud Server',
            'Networking', 'Mobile App'],
    desc: `Academic IoT prototype that used sensors and a microcontroller to detect
    parking-space occupancy and demonstrate automated gate logic.`,
    bullets: [
      'Sensor-based occupancy detection — monitors each parking spot individually',
      'Microcontroller integration sends real-time data to a cloud server via networking',
      'Displayed space availability through a simple prototype interface',
      'Demonstrated automated entry and exit logic on a physical model',
    ],
    reverse: true,
  },
];

function useScrollReveal(ref) {
  useEffect(() => {
    const el = ref.current;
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
      { threshold: 0.08 }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [ref]);
}

function FeaturedCard({ p }) {
  return (
    <div className="project-card-featured fade-up">
      <div className="featured-top">
        <div>
          <div className="project-num">{p.num}</div>
          <h3 className="project-title">{p.title}</h3>
          <div className="project-date-str">{p.date}</div>
          <p className="project-desc" style={{ maxWidth: '680px' }}>{p.desc.trim()}</p>
          <ul className="project-desc" style={{ paddingLeft: '18px', marginBottom: '24px' }}>
            {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
          <div className="project-stack">
            {p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}
          </div>
        </div>

        <div className="project-links" style={{ flexDirection: 'column', alignItems: 'flex-end', gap: '10px', flexShrink: 0 }}>
          <a
            href={p.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <i className="fas fa-external-link-alt" aria-hidden="true"></i>
            Live Demo
          </a>
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <i className="fab fa-github" aria-hidden="true"></i>
            GitHub
          </a>
        </div>
      </div>

      {p.carousel && (
        <div style={{
          marginTop: '36px',
          borderRadius: '12px',
          overflow: 'hidden',
          aspectRatio: '16 / 9',
          border: '1px solid var(--border)',
        }}>
          <Carousel images={p.carousel} alt="XAI Recommender dashboard" />
        </div>
      )}

      <div className="featured-stats">
        {p.stats.map((s) => (
          <div className="featured-stat" key={s.key}>
            <div className="featured-stat-val">{s.val}</div>
            <div className="featured-stat-key">{s.key}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StandardCard({ p }) {
  return (
    <div className={`project-card${p.reverse ? ' reverse' : ''} fade-up`}>
      {/* Image / Carousel side */}
      <div
        className="project-image-side"
        style={p.carouselContain ? { aspectRatio: 'unset', height: '420px' } : {}}
      >
        {p.carousel ? (
          <Carousel
            images={p.carousel}
            alt={p.imageAlt}
            objectFit={p.carouselContain ? 'contain' : 'cover'}
          />
        ) : (
          <img
            src={p.image}
            alt={p.imageAlt}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
      </div>

      {/* Content side */}
      <div className="project-content">
        <div className="project-num">{p.num}</div>
        <h3 className="project-title">{p.title}</h3>
        <div className="project-date-str">{p.date}</div>

        <p className="project-desc">{p.desc.trim()}</p>

        <ul className="project-desc" style={{ paddingLeft: '18px', marginBottom: '8px' }}>
          {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>

        <div className="project-stack">
          {p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}
        </div>

        <div className="project-links">
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <i className="fab fa-github" aria-hidden="true"></i>
              GitHub
            </a>
          )}
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <i className="fas fa-external-link-alt" aria-hidden="true"></i>
              Live Demo
            </a>
          )}
          {!p.github && !p.live && (
            <span className="tag" style={{ fontStyle: 'italic' }}>No public repo</span>
          )}
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section className="projects section" id="projects" ref={sectionRef}>
      <div className="container">
        <p className="section-eyebrow fade-up">Selected Work</p>
        <h2 className="section-title fade-up fade-up-d1">Projects</h2>
        <p className="section-sub fade-up fade-up-d2">
          A focused selection showing data work, machine learning and software fundamentals.
        </p>

        <div className="projects-list">
          <FeaturedCard p={FEATURED} />
          {STANDARD.map((p) => <StandardCard key={p.num} p={p} />)}
        </div>
      </div>
    </section>
  );
}

export default Projects;
