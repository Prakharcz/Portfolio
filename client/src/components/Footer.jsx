import { useTheme } from '../context/ThemeContext';
import './Footer.css';

export default function Footer() {
  const { theme } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer className={`footer ${theme}`}>
      <div className="container footer-inner">
        <p>Designed & built by <strong>Prakhar Porwal</strong></p>
        <p className="footer-year">© {year} · All rights reserved</p>
      </div>
    </footer>
  );
}
