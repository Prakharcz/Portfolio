import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCode, FaDatabase } from 'react-icons/fa';
import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiR,
  SiNumpy,
  SiPandas,
  SiPlotly,
  SiScikitlearn,
  SiJupyter,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiHtml5,
  SiCss,
  SiGit,
  SiGithub,
  SiLinux,
  SiLatex,
} from 'react-icons/si';
import { skills } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import './Skills.css';

const skillIcons = {
  Python: [SiPython],
  'C++': [SiCplusplus],
  JavaScript: [SiJavascript],
  SQL: [FaDatabase],
  R: [SiR],
  NumPy: [SiNumpy],
  Pandas: [SiPandas],
  Matplotlib: [SiPlotly],
  'Scikit-learn': [SiScikitlearn],
  Jupyter: [SiJupyter],
  React: [SiReact],
  'Node.js': [SiNodedotjs],
  Express: [SiExpress],
  MongoDB: [SiMongodb],
  'HTML/CSS': [SiHtml5, SiCss],
  Git: [SiGit],
  GitHub: [SiGithub],
  'VS Code': [FaCode],
  Linux: [SiLinux],
  LaTeX: [SiLatex],
};

export default function Skills() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className={`skills ${theme}`} ref={ref}>
      <div className="container">
        <div className={`skills-panel ${theme}`}>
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
                <div className="skill-list">
                  {group.items.map((item, ii) => (
                    <motion.span
                      key={ii}
                      className={`skill-item ${theme}`}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <span className="skill-icon" aria-hidden="true">
                        {(skillIcons[item] || [FaCode]).map((Icon, iconIndex) => (
                          <Icon key={iconIndex} size={20} />
                        ))}
                      </span>
                      <span>{item}</span>
                    </motion.span>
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
