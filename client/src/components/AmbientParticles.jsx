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
  '.skill-item',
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
    let rodForms = [];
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

      const particleCount = clamp(Math.round((width * height) / 32000), 18, 52);
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.18,
        radius: 5 + Math.random() * 6,
      }));
      const rodCount = clamp(Math.round((width * height) / 280000), 3, 7);
      rodForms = Array.from({ length: rodCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.07,
        vy: (Math.random() - 0.5) * 0.06,
        angle: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.00035,
        length: clamp(width * (0.12 + Math.random() * 0.1), 130, 270),
        rodWidth: 18 + Math.random() * 13,
        sphereRadius: 28 + Math.random() * 16,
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

    const drawPipe = (from, to, distance, maxDistance, strength, color, time, phase = 0) => {
      const fade = 1 - distance / maxDistance;
      const opacity = Math.min(1, (0.12 + fade * 0.28) * strength);
      const gradient = context.createLinearGradient(from.x, from.y, to.x, to.y);
      gradient.addColorStop(0, `rgba(${color}, ${opacity * 0.55})`);
      gradient.addColorStop(0.5, `rgba(${color}, ${opacity})`);
      gradient.addColorStop(1, `rgba(${color}, ${opacity * 0.55})`);

      context.save();
      context.lineCap = 'round';
      context.lineWidth = 3.5;
      context.strokeStyle = gradient;
      context.shadowBlur = 12;
      context.shadowColor = `rgba(${color}, ${opacity * 0.8})`;
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.stroke();
      context.shadowBlur = 0;
      context.lineWidth = 1;
      context.strokeStyle = `rgba(255, 245, 205, ${opacity * 0.65})`;
      context.stroke();

      if (!reducedMotion) {
        const progress = ((time * 0.00008 + phase) % 1);
        const pulseX = from.x + (to.x - from.x) * progress;
        const pulseY = from.y + (to.y - from.y) * progress;
        context.beginPath();
        context.arc(pulseX, pulseY, 2.2, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 248, 220, ${opacity * 2})`;
        context.shadowBlur = 10;
        context.shadowColor = `rgba(${color}, ${opacity})`;
        context.fill();
      }
      context.restore();
    };

    const drawSphere = (particle, color, isLight, opacity = 1) => {
      const sphere = context.createRadialGradient(
        particle.x - particle.radius * 0.35,
        particle.y - particle.radius * 0.4,
        particle.radius * 0.08,
        particle.x,
        particle.y,
        particle.radius,
      );
      sphere.addColorStop(0, `rgba(255, 249, 218, ${(isLight ? 0.9 : 0.95) * opacity})`);
      sphere.addColorStop(0.25, `rgba(${color}, ${0.95 * opacity})`);
      sphere.addColorStop(1, `rgba(${color}, ${(isLight ? 0.35 : 0.5) * opacity})`);

      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = sphere;
      context.shadowBlur = particle.radius * (opacity > 0.6 ? 1.8 : 0.9);
      context.shadowColor = `rgba(${color}, ${(isLight ? 0.28 : 0.42) * opacity})`;
      context.fill();
      context.shadowBlur = 0;
      context.lineWidth = 0.8;
      context.strokeStyle = `rgba(${color}, ${(isLight ? 0.35 : 0.55) * opacity})`;
      context.stroke();
    };

    const drawRodForm = (form, color, isLight) => {
      const halfLength = form.length / 2;
      const from = {
        x: form.x - Math.cos(form.angle) * halfLength,
        y: form.y - Math.sin(form.angle) * halfLength,
      };
      const to = {
        x: form.x + Math.cos(form.angle) * halfLength,
        y: form.y + Math.sin(form.angle) * halfLength,
      };
      const rodGradient = context.createLinearGradient(from.x, from.y, to.x, to.y);
      rodGradient.addColorStop(0, `rgba(${color}, ${isLight ? 0.16 : 0.24})`);
      rodGradient.addColorStop(0.5, `rgba(${color}, ${isLight ? 0.27 : 0.36})`);
      rodGradient.addColorStop(1, `rgba(${color}, ${isLight ? 0.16 : 0.24})`);

      context.save();
      context.lineCap = 'round';
      context.lineWidth = form.rodWidth;
      context.strokeStyle = rodGradient;
      context.shadowBlur = 22;
      context.shadowColor = `rgba(${color}, ${isLight ? 0.16 : 0.24})`;
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.stroke();
      context.shadowBlur = 0;
      context.lineWidth = Math.max(2, form.rodWidth * 0.14);
      context.strokeStyle = `rgba(255, 247, 215, ${isLight ? 0.2 : 0.28})`;
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.stroke();
      context.restore();

      drawSphere({ ...from, radius: form.sphereRadius }, color, isLight, 0.78);
      drawSphere({ ...to, radius: form.sphereRadius }, color, isLight, 0.78);
    };

    const drawFrame = (time) => {
      const isLight = document.body.classList.contains('light');
      const colorVariable = isLight ? '--accent-dark-rgb' : '--accent-light-rgb';
      const color = getComputedStyle(document.documentElement)
        .getPropertyValue(colorVariable)
        .trim();
      context.clearRect(0, 0, width, height);

      rodForms.forEach((form) => {
        if (reducedMotion) return;

        const extent = form.length / 2 + form.sphereRadius;
        form.x += form.vx;
        form.y += form.vy;
        form.angle += form.spin;
        if (form.x < -extent || form.x > width + extent) form.vx *= -1;
        if (form.y < -extent || form.y > height + extent) form.vy *= -1;
        form.x = clamp(form.x, -extent, width + extent);
        form.y = clamp(form.y, -extent, height + extent);
      });

      if (!reducedMotion && time - lastDriftChange > 1800) {
        particles.forEach((particle) => {
          particle.vx = clamp(particle.vx + (Math.random() - 0.5) * 0.035, -0.11, 0.11);
          particle.vy = clamp(particle.vy + (Math.random() - 0.5) * 0.03, -0.09, 0.09);
        });
        lastDriftChange = time;
      }

      rodForms.forEach((form) => drawRodForm(form, color, isLight));

      particles.forEach((particle) => {
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x < particle.radius || particle.x > width - particle.radius) particle.vx *= -1;
          if (particle.y < particle.radius || particle.y > height - particle.radius) particle.vy *= -1;
          particle.x = clamp(particle.x, particle.radius, width - particle.radius);
          particle.y = clamp(particle.y, particle.radius, height - particle.radius);
        }
      });

      const networkDistance = Math.min(260, Math.max(175, width * 0.16));
      const degrees = Array(particles.length).fill(0);
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const first = particles[i];
          const second = particles[j];
          const distance = Math.hypot(first.x - second.x, first.y - second.y);

          if (distance < networkDistance && degrees[i] < 3 && degrees[j] < 3) {
            drawPipe(first, second, distance, networkDistance, 1, color, time, (i + j) / particles.length);
            degrees[i] += 1;
            degrees[j] += 1;
          }
        }
      }

      particles.forEach((particle) => drawSphere(particle, color, isLight));

      if (pointer.active) {
        const pointerDistance = 210;
        particles.forEach((particle) => {
          const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
          if (distance < pointerDistance) {
            drawPipe(
              particle,
              pointer,
              distance,
              pointerDistance,
              0.75,
              color,
              time,
            );
          }
        });

        drawSphere({ ...pointer, radius: 3 }, color, isLight);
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
