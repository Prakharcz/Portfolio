import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Code2, BarChart3 } from 'lucide-react';
import {
  personalInfo,
  education,
  universityUrl,
  airForceSchoolUrl,
  policeModernSchoolUrl,
} from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import hbtuCampus from '../assets/hbtu-campus.png';
import policeModernSchool from '../assets/police-modern-school.png';
import airForceSchool from '../assets/air-force-school-manauri.png';
import './About.css';

const highlights = [
  { icon: <GraduationCap size={24} />, label: 'Education', value: 'BS-MS Mathematics and Data Science' },
  { icon: <BarChart3 size={24} />, label: 'Focus', value: 'Data Science & ML' },
  { icon: <Code2 size={24} />, label: 'Stack', value: 'Python, C++, MERN' },
];

const educationLinks = {
  [personalInfo.university]: universityUrl,
  'Air Force School, Manauri': airForceSchoolUrl,
  'Police Modern School, 4 BN PAC': policeModernSchoolUrl,
};

const educationInstitutions = [
  {
    institution: 'Harcourt Butler Technical University',
    url: universityUrl,
    image: hbtuCampus,
    alt: 'Harcourt Butler Technical University campus',
  },
  {
    institution: 'Air Force School, Manauri',
    url: airForceSchoolUrl,
    image: airForceSchool,
    alt: 'Air Force School Manauri campus',
  },
  {
    institution: 'Police Modern School, 4 BN PAC',
    url: policeModernSchoolUrl,
    image: policeModernSchool,
    alt: 'Police Modern School campus',
  },
];

export default function About() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className={`about ${theme}`} ref={ref}>
      <div className="container">
        <div className={`about-panel ${theme}`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              About <span>Me</span>
            </h2>
            <p className="section-subtitle">A little bit about who I am</p>
          </motion.div>

          <div className="about-grid">
            <motion.div
              className="about-text"
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p>{personalInfo.bio}</p>
              <p style={{ marginTop: '1rem', opacity: 0.75 }}>
                Currently pursuing my integrated degree at{' '}
                <strong>
                  <a className="university-link" href={universityUrl} target="_blank" rel="noopener noreferrer">
                    {personalInfo.university}
                  </a>
                </strong>, I
                combine strong mathematical foundations with practical programming skills to tackle
                data-driven challenges.
              </p>
              <p style={{ marginTop: '1rem', opacity: 0.75 }}>
                Outside academics, I enjoy building full-stack projects, contributing to open source,
                and continuously learning new technologies across the data science and software
                engineering spectrum.
              </p>

            </motion.div>

            <motion.div
              className="about-highlights"
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  className={`highlight-card ${theme}`}
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <span className="highlight-icon">{h.icon}</span>
                  <h4>{h.value}</h4>
                  <p>{h.label}</p>
                </motion.div>
              ))}

              <motion.div
                className={`highlight-card highlight-card--accent ${theme}`}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <span className="highlight-number">∞</span>
                <h4>Always Learning</h4>
                <p>Curious & driven</p>
              </motion.div>
            </motion.div>
          </div>

          <div className="about-education">
            <h3 className="education-heading">Education</h3>
            {education.map((edu, i) => (
              <div key={i} className="education-row">
                <div className={`edu-card ${theme}`}>
                  <div className="edu-card-content">
                    <GraduationCap size={20} style={{ color: 'var(--accent)' }} />
                    <div>
                      <h4>{edu.degree}</h4>
                      <p>
                        {educationLinks[edu.institution] ? (
                          <a className="university-link" href={educationLinks[edu.institution]} target="_blank" rel="noopener noreferrer">
                            {edu.institution}
                          </a>
                        ) : edu.institution}
                        {' · '}
                        {edu.year}
                      </p>
                      <small>{edu.description}</small>
                    </div>
                  </div>
                  {educationInstitutions
                    .filter((institution) => institution.institution === edu.institution)
                    .map((institution) => (
                      <a
                        key={institution.institution}
                        className="education-image-link"
                        href={institution.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={institution.institution}
                      >
                        <img
                          className="education-image"
                          src={institution.image}
                          alt={institution.alt}
                        />
                      </a>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
