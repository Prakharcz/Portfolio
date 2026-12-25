import { useState, useEffect, useRef } from 'react';
import { Sun, Moon, Menu, X, Pipette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const navLinks = [
  { label: 'Home', to: 'hero' },
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Experience', to: 'experience' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact', to: 'contact' },
];

export default function Navbar({ activePanel, onNavigate }) {
  const { theme, toggleTheme, accentColor, setAccentColor } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const accentInputRef = useRef(null);

  useEffect(() => {
    const panel = document.querySelector('.panel-viewport');
    if (!panel) return undefined;

    const onScroll = () => setScrolled(activePanel !== 'hero' || panel.scrollTop > 50);
    onScroll();
    panel.addEventListener('scroll', onScroll, { passive: true });
    return () => panel.removeEventListener('scroll', onScroll);
  }, [activePanel]);

  return (
    <nav
      className={`navbar ${scrolled ? 'scrolled' : ''} ${theme} ${activePanel === 'intro' ? 'intro-active' : ''}`}
    >
      <div className="navbar-container">
        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.to}>
              <button
                type="button"
                className={activePanel === link.to ? 'active' : ''}
                aria-current={activePanel === link.to ? 'page' : undefined}
                onClick={() => {
                  onNavigate(link.to);
                  setMenuOpen(false);
                }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <button
            className="accent-picker-toggle"
            onClick={() => accentInputRef.current?.click()}
            aria-label="Choose accent color"
            title="Choose accent color"
          >
            <Pipette size={20} />
          </button>
          <input
            ref={accentInputRef}
            className="accent-color-input"
            type="color"
            value={accentColor}
            onChange={(event) => setAccentColor(event.target.value)}
            aria-label="Accent color"
            tabIndex={-1}
          />
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
