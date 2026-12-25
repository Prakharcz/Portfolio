import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Mail, ArrowDown, GraduationCap } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo, universityUrl } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import profileImage from '../assets/profile.png';
import './Hero.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
};

export default function Hero() {
  const { theme } = useTheme();
  const profileRef = useRef(null);

  useEffect(() => {
    const profile = profileRef.current;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!profile || prefersReducedMotion) return undefined;

    const resetPosition = () => {
      profile.style.setProperty('--repel-x', '0px');
      profile.style.setProperty('--repel-y', '0px');
    };

    const moveAwayFromPointer = (event) => {
      if (event.pointerType === 'touch') {
        resetPosition();
        return;
      }

      const rect = profile.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const centerDistance = Math.hypot(dx, dy);
      const edgeDistance = centerDistance - Math.min(rect.width, rect.height) / 2;
      const responseDistance = 180;

      if (edgeDistance <= 0 || edgeDistance >= responseDistance || centerDistance === 0) {
        resetPosition();
        return;
      }

      const movement = 14 * (1 - edgeDistance / responseDistance);
      profile.style.setProperty('--repel-x', `${(-dx / centerDistance) * movement}px`);
      profile.style.setProperty('--repel-y', `${(-dy / centerDistance) * movement}px`);
    };

    const pointerOut = (event) => {
      if (event.relatedTarget === null) resetPosition();
    };

    window.addEventListener('pointermove', moveAwayFromPointer, { passive: true });
    window.addEventListener('pointerout', pointerOut);

    return () => {
      window.removeEventListener('pointermove', moveAwayFromPointer);
      window.removeEventListener('pointerout', pointerOut);
      resetPosition();
    };
  }, []);

  return (
    <section id="hero" className={`hero ${theme}`}>
      <div className="hero-bg-grid" />
      <div className="container hero-content">
        <div className="hero-text">
          <motion.p
            className="hero-greeting"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            👋 Hello, I&apos;m
          </motion.p>

          <motion.h1
            className="hero-name"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            {personalInfo.name.split(' ')[0]}{' '}
            <span className="accent">{personalInfo.name.split(' ')[1]}</span>
          </motion.h1>

          <motion.h2
            className="hero-title"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            {personalInfo.title}
          </motion.h2>

          <motion.p
            className="hero-university"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            <GraduationCap className="hero-university-icon" aria-hidden="true" />{' '}
            <a className="university-link" href={universityUrl} target="_blank" rel="noopener noreferrer">
              {personalInfo.university}
            </a>
          </motion.p>

          <motion.p
            className="hero-bio"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            className="hero-buttons"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={5}
          >
            <Link to="projects" smooth duration={500} offset={-80}>
              <button className="accent-btn">View Projects</button>
            </Link>
            <Link to="contact" smooth duration={500} offset={-80}>
              <button className="outline-btn">Contact Me</button>
            </Link>
          </motion.div>

          <motion.div
            className="hero-socials"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={6}
          >
            <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub size={22} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={22} />
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <Mail size={22} />
            </a>
          </motion.div>
        </div>

        <motion.div
          ref={profileRef}
          className="hero-profile"
          initial={{ opacity: 0, scale: 0.92, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
        >
          <div className="hero-profile-inner">
            <div className="hero-profile-ring" />
            <img src={profileImage} alt={personalInfo.name} />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <Link to="about" smooth duration={500} offset={-80}>
          <ArrowDown size={20} className="bounce" />
        </Link>
      </motion.div>
    </section>
  );
}
