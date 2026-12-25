import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import nexbuildProject from '../assets/nexbuild-project.png';
import pitWallProject from '../assets/pit-wall-project.png';
import './Projects.css';

const projectImages = [nexbuildProject, pitWallProject];

export default function Projects() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className={`projects ${theme}`} ref={ref}>
      <div className="container">
        <div className={`projects-panel ${theme}`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              My <span>Projects</span>
            </h2>
            <p className="section-subtitle">Things I&apos;ve built and worked on</p>
          </motion.div>

          <div className="projects-grid">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                className={`project-card ${theme} ${project.featured ? 'featured' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <img
                  className="project-image"
                  src={projectImages[i]}
                  alt={`${project.title} project screenshot`}
                />
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-links">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                        <FaGithub size={18} />
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" aria-label="Live demo">
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((t, ti) => (
                    <span key={ti} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
