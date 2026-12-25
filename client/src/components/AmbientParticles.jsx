import { useEffect, useRef } from 'react';
import './AmbientParticles.css';

const hoverableSelector = [
  'a',
  'button',
  'input',
  'textarea',
  'select',
  '[role="button"]',
  '.highlight-card',
  '.edu-card',
  '.skill-group',
  '.skill-tag',
  '.experience-card',
  '.project-card',
  '.contact-form',
  '.contact-link',
  '.social-link',
  '.hero-profile',
].join(', ');

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function AmbientParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrame = 0;
    let lastDriftChange = 0;
    let hoveredElement = null;
    let selectionRange = null;
    const pointer = { x: 0, y: 0, active: false };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setHoveredElement = (element) => {
      if (hoveredElement === element) return;
      hoveredElement?.classList.remove('particle-hover-glow');
      hoveredElement = element;
      hoveredElement?.classList.add('particle-hover-glow');
    };

    const findHoverable = (element) => (
      element instanceof Element ? element.closest(hoverableSelector) : null
    );

    const updateSelection = () => {
      const selection = window.getSelection();

      if (!selection || selection.isCollapsed || !selection.rangeCount) {
        selectionRange = null;
        return false;
      }

      selectionRange = selection.getRangeAt(0).cloneRange();
      const container = selectionRange.commonAncestorContainer;
      const element = container instanceof Element ? container : container.parentElement;
      setHoveredElement(findHoverable(element));
      return true;
    };

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.ceil(width * pixelRatio);
      canvas.height = Math.ceil(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const particleCount = clamp(Math.round((width * height) / 15000), 28, 110);
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.04,
        vy: (Math.random() - 0.5) * 0.04,
        radius: 1.8 + Math.random() * 1.2,
      }));
    };

    const pointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;

      if (!updateSelection()) {
        setHoveredElement(findHoverable(event.target));
      }
    };

    const pointerOut = (event) => {
      if (event.relatedTarget !== null) return;
      pointer.active = false;
      if (!selectionRange) setHoveredElement(null);
    };

    const selectionChange = () => {
      if (updateSelection()) return;

      const element = pointer.active
        ? document.elementFromPoint(pointer.x, pointer.y)
        : null;
      setHoveredElement(findHoverable(element));
    };

    const pointerScroll = () => {
      if (!pointer.active || selectionRange) return;
      setHoveredElement(findHoverable(document.elementFromPoint(pointer.x, pointer.y)));
    };

    const focusIn = (event) => setHoveredElement(findHoverable(event.target));
    const focusOut = () => {
      if (!pointer.active && !selectionRange) setHoveredElement(null);
    };

    const drawConnection = (from, to, distance, maxDistance, strength, color) => {
      const fade = 1 - distance / maxDistance;
      const opacity = Math.min(1, (0.28 + fade * 0.72) * strength);
      context.strokeStyle = `rgba(${color}, ${opacity})`;
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.stroke();
    };

    const drawFrame = (time) => {
      const isLight = document.body.classList.contains('light');
      const colorVariable = isLight ? '--accent-dark-rgb' : '--accent-light-rgb';
      const color = getComputedStyle(document.documentElement)
        .getPropertyValue(colorVariable)
        .trim();
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1.5;

      if (!reducedMotion && time - lastDriftChange > 1800) {
        particles.forEach((particle) => {
          particle.vx = clamp(particle.vx + (Math.random() - 0.5) * 0.012, -0.025, 0.025);
          particle.vy = clamp(particle.vy + (Math.random() - 0.5) * 0.012, -0.025, 0.025);
        });
        lastDriftChange = time;
      }

      particles.forEach((particle) => {
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
          particle.x = clamp(particle.x, 0, width);
          particle.y = clamp(particle.y, 0, height);
        }
      });

      const networkDistance = 125;
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const first = particles[i];
          const second = particles[j];
          const distance = Math.hypot(first.x - second.x, first.y - second.y);

          if (distance < networkDistance) {
            drawConnection(first, second, distance, networkDistance, 1.2, color);
          }
        }
      }

      context.shadowBlur = 6;
      context.shadowColor = `rgba(${color}, ${isLight ? 0.45 : 0.65})`;
      particles.forEach((particle) => {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${color}, 1)`;
        context.fill();
      });
      context.shadowBlur = 0;

      if (pointer.active) {
        const pointerDistance = 210;
        particles.forEach((particle) => {
          const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
          if (distance < pointerDistance) {
            drawConnection(
              particle,
              pointer,
              distance,
              pointerDistance,
              1,
              color,
            );
          }
        });

        context.beginPath();
        context.arc(pointer.x, pointer.y, 2.8, 0, Math.PI * 2);
        context.fillStyle = `rgba(${color}, 0.9)`;
        context.fill();
      }

      animationFrame = window.requestAnimationFrame(drawFrame);
    };

    resize();
    animationFrame = window.requestAnimationFrame(drawFrame);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', pointerMove, { passive: true });
    window.addEventListener('pointerout', pointerOut);
    window.addEventListener('scroll', pointerScroll, { passive: true, capture: true });
    window.addEventListener('focusin', focusIn);
    window.addEventListener('focusout', focusOut);
    document.addEventListener('selectionchange', selectionChange);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', pointerMove);
      window.removeEventListener('pointerout', pointerOut);
      window.removeEventListener('scroll', pointerScroll, true);
      window.removeEventListener('focusin', focusIn);
      window.removeEventListener('focusout', focusOut);
      document.removeEventListener('selectionchange', selectionChange);
      hoveredElement?.classList.remove('particle-hover-glow');
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-particles" aria-hidden="true" />;
}
