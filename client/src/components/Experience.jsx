import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { experiences, universityUrl } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import mathCertificate from '../assets/math-workshop-certificate.png';
import gdgCertificate from '../assets/gdg-hackathon-certificate.png';
import hacktoberfestImage from '../assets/hacktoberfest.png';
import kiroBuildLab from '../assets/kiro-build-lab.png';
import './Experience.css';

const images = [mathCertificate, gdgCertificate, hacktoberfestImage, kiroBuildLab];

function ExperienceCard({ experience, image, index }) {
  const { theme } = useTheme();
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-80px 0px -80px 0px', amount: 0.25 });

  return (
    <motion.article
      ref={ref}
      className={`experience-card ${theme}`}
      initial={{ opacity: 0, y: 45, scale: 0.96 }}
      animate={
        inView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: index % 2 === 0 ? 45 : -45, scale: 0.96 }
      }
      transition={{ duration: 0.55, delay: inView ? index * 0.08 : 0, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
    >
      <img
        className="experience-image"
        src={image}
        alt={`${experience.title} certificate or post`}
      />
      <div className="experience-content">
        <div className="experience-meta">
          {experience.type === 'AWS Student Builders' ? (
            <a
              className="experience-type-link"
              href="https://aws-sbg-hbtu.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {experience.type}
            </a>
          ) : (
            <span>{experience.type}</span>
          )}
          <small>{experience.date}</small>
        </div>
        <h3>{experience.title}</h3>
        <p>
          {experience.description
            .split(/(HBTU|Harcourt Butler Technical University)/gi)
            .map((part, partIndex) => (
              /^(HBTU|Harcourt Butler Technical University)$/i.test(part) ? (
                <a
                  key={partIndex}
                  className="university-link"
                  href={universityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {part}
                </a>
              ) : part
            ))}
        </p>
        <a
          className="experience-link"
          href={experience.link}
          target="_blank"
          rel="noreferrer"
        >
          View on LinkedIn <ExternalLink size={16} />
        </a>
      </div>
    </motion.article>
  );
}

export default function Experience() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-100px' });

  return (
    <section id="experience" className={`experience ${theme}`} ref={ref}>
      <div className="container">
        <div className={`experience-panel ${theme}`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              My <span>Experience</span>
            </h2>
            <p className="section-subtitle">Workshops and hackathons I have participated in</p>
          </motion.div>

          <div className="experience-grid">
            {experiences.map((experience, index) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                image={images[index]}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
