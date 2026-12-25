import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { skills } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import './Skills.css';

export default function Skills() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className={`skills ${theme}`} ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>
          <p className="section-subtitle">Technologies and tools I work with</p>
        </motion.div>

        <div className="skills-grid">
          {skills.map((group, gi) => (
            <motion.div
              key={gi}
              className={`skill-group ${theme}`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
            >
              <h3 className="skill-category">
                <span className="category-dot" />
                {group.category}
              </h3>
              <div className="skill-tags">
                {group.items.map((item, ii) => (
                  <motion.span
                    key={ii}
                    className={`skill-tag ${theme}`}
                    whileHover={{ scale: 1.08, y: -2 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
