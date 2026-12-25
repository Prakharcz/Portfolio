import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from 'react-icons/fa';
import axios from 'axios';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import './Contact.css';

export default function Contact() {
  const { theme } = useTheme();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // 'loading' | 'success' | 'error'

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');
      await axios.post(`${apiUrl}/api/contact`, form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className={`contact ${theme}`} ref={ref}>
      <div className="container">
        <div className={`contact-panel ${theme}`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              Get In <span>Touch</span>
            </h2>
            <p className="section-subtitle">
              I&apos;m open to internship opportunities and collaborations
            </p>
          </motion.div>

          <div className="contact-grid">
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3>Let&apos;s Connect</h3>
              <p>
                Whether you have an internship offer, a project idea, or just want to say hi — my
                inbox is always open.
              </p>

              <div className="contact-links">
                <a href={`mailto:${personalInfo.email}`} className={`contact-link ${theme}`}>
                  <Mail size={20} />
                  <span>{personalInfo.email} — Personal</span>
                </a>
                <a href={`mailto:${personalInfo.collegeEmail}`} className={`contact-link ${theme}`}>
                  <Mail size={20} />
                  <span>{personalInfo.collegeEmail} — College</span>
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`contact-link ${theme}`}
                >
                  <FaGithub size={20} />
                  <span>Prakharcz</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`contact-link ${theme}`}
                >
                  <FaLinkedin size={20} />
                  <span>Prakhar Porwal</span>
                </a>
              </div>

              <div className="social-me">
                <h4>Social Me</h4>
                <div className="social-me-links">
                  <a
                    href={personalInfo.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className={`social-link ${theme}`}
                    aria-label="Instagram"
                  >
                    <FaInstagram size={20} />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={personalInfo.x}
                    target="_blank"
                    rel="noreferrer"
                    className={`social-link ${theme}`}
                    aria-label="X"
                  >
                    <FaTwitter size={20} />
                    <span>X</span>
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.form
              className={`contact-form ${theme}`}
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    maxLength={120}
                    autoComplete="name"
                    required
                    className={theme}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    maxLength={254}
                    autoComplete="email"
                    required
                    className={theme}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Your message..."
                  value={form.message}
                  onChange={handleChange}
                  maxLength={5000}
                  required
                  className={theme}
                />
              </div>

              {status === 'success' && (
                <div className="form-status success">
                  <CheckCircle size={18} /> Message sent! I&apos;ll get back to you soon.
                </div>
              )}
              {status === 'error' && (
                <div className="form-status error">
                  <AlertCircle size={18} /> Something went wrong. Please try again.
                </div>
              )}

              <button type="submit" className="accent-btn" disabled={status === 'loading'}>
                {status === 'loading' ? 'Sending…' : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
