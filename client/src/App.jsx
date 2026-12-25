import { useCallback, useEffect, useRef, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import AmbientParticles from './components/AmbientParticles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './index.css';

const panelIds = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];

const getPanelFromLocation = () => {
  const requestedPanel = window.location.hash.slice(1);
  return panelIds.includes(requestedPanel) ? requestedPanel : 'hero';
};

export default function App() {
  const [activePanel, setActivePanel] = useState(getPanelFromLocation);
  const panelRef = useRef(null);

  const navigateToPanel = useCallback((panel) => {
    if (!panelIds.includes(panel)) return;

    setActivePanel(panel);
    if (window.location.hash !== `#${panel}`) {
      window.history.pushState(null, '', `#${panel}`);
    }
  }, []);
  useEffect(() => {
    const handleHistoryNavigation = () => setActivePanel(getPanelFromLocation());
    window.addEventListener('popstate', handleHistoryNavigation);
    return () => window.removeEventListener('popstate', handleHistoryNavigation);
  }, []);

  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [activePanel]);

  return (
    <ThemeProvider>
      <AmbientParticles />
      <Navbar activePanel={activePanel} onNavigate={navigateToPanel} />
      <main>
        <div ref={panelRef} className={`panel-viewport panel-${activePanel}`}>
          <Hero onNavigate={navigateToPanel} />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
          {activePanel !== 'hero' && activePanel !== 'intro' && <Footer />}
        </div>
      </main>
    </ThemeProvider>
  );
}
