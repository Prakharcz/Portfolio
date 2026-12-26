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

const logoTypes = [
  { type: 'python', label: 'PY' },
  { type: 'code', label: 'C++' },
  { type: 'database', label: 'SQL' },
  { type: 'mongodb', label: 'MDB' },
  { type: 'data', label: 'DATA' },
  { type: 'binary', label: '0101' },
  { type: 'chip', label: 'AI' },
  { type: 'chart', label: 'ML' },
  { type: 'network', label: 'NET' },
  { type: 'neural', label: 'NN' },
  { type: 'git', label: 'GIT' },
  { type: 'cloud', label: 'API' },
  { type: 'stats', label: 'DS' },
  { type: 'javascript', label: 'JS' },
  { type: 'pandas', label: 'PAND' },
  { type: 'numpy', label: 'NP' },
  { type: 'tensorflow', label: 'TENS' },
  { type: 'pytorch', label: 'TORCH' },
  { type: 'react', label: 'REACT' },
  { type: 'node', label: 'NODE' },
  { type: 'html', label: 'HTML' },
  { type: 'linux', label: 'LINUX' },
  { type: 'docker', label: 'DOCK' },
  { type: 'postgres', label: 'PG' },
  { type: 'redis', label: 'REDIS' },
  { type: 'r', label: 'R' },
];

export default function AmbientParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let logos = [];
    let particles = [];
    let animationFrame = 0;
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

      const logoCount = clamp(Math.round(width / 62), 16, 32);
      const columns = Math.ceil(Math.sqrt(logoCount * (width / height)));
      const rows = Math.ceil(logoCount / columns);
      logos = Array.from({ length: logoCount }, (_, index) => {
        const lane = index % 2 === 0 ? 1 : -1;
        const template = logoTypes[index % logoTypes.length];
        const column = index % columns;
        const row = Math.floor(index / columns);
        const cellWidth = width / columns;
        const cellHeight = height / rows;
        return {
          ...template,
          x: (column + 0.3 + Math.random() * 0.4) * cellWidth,
          y: (row + 0.3 + Math.random() * 0.4) * cellHeight,
          vx: lane * (0.08 + Math.random() * 0.12),
          vy: (Math.random() - 0.5) * 0.12,
          angle: (Math.random() - 0.5) * 0.16,
          spin: (Math.random() - 0.5) * 0.00018,
          phase: Math.random() * Math.PI * 2,
          size: clamp(Math.min(cellWidth, cellHeight) * 0.62, 38, 54),
        };
      });

      const particleCount = clamp(Math.round((width * height) / 20000), 36, 76);
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.09,
        vy: (Math.random() - 0.5) * 0.08,
        radius: 1.2 + Math.random() * 1.8,
        influence: 0,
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

    const roundedRect = (x, y, logoWidth, logoHeight, radius) => {
      context.beginPath();
      context.moveTo(x + radius, y);
      context.arcTo(x + logoWidth, y, x + logoWidth, y + logoHeight, radius);
      context.arcTo(x + logoWidth, y + logoHeight, x, y + logoHeight, radius);
      context.arcTo(x, y + logoHeight, x, y, radius);
      context.arcTo(x, y, x + logoWidth, y, radius);
      context.closePath();
    };

    const drawDatabase = (x, y, size, accentRgb, isLight) => {
      context.strokeStyle = `rgba(${accentRgb}, ${isLight ? 0.88 : 0.72})`;
      context.fillStyle = `rgba(${accentRgb}, ${isLight ? 0.12 : 0.16})`;
      context.lineWidth = 2;
      context.beginPath();
      context.ellipse(x, y - size * 0.22, size * 0.24, size * 0.09, 0, 0, Math.PI * 2);
      context.fill();
      context.stroke();
      context.beginPath();
      context.moveTo(x - size * 0.24, y - size * 0.22);
      context.bezierCurveTo(x - size * 0.24, y + size * 0.02, x - size * 0.24, y + size * 0.18, x - size * 0.24, y + size * 0.22);
      context.bezierCurveTo(x - size * 0.24, y + size * 0.34, x + size * 0.24, y + size * 0.34, x + size * 0.24, y + size * 0.22);
      context.lineTo(x + size * 0.24, y - size * 0.22);
      context.stroke();
      context.beginPath();
      context.moveTo(x - size * 0.24, y);
      context.bezierCurveTo(x - size * 0.08, y + size * 0.12, x + size * 0.08, y + size * 0.12, x + size * 0.24, y);
      context.stroke();
    };

    const drawLogo = (logo, time, isLight, accentRgb) => {
      const floatY = reducedMotion ? 0 : Math.sin(time * 0.00055 + logo.phase) * 8;
      const x = logo.x;
      const y = logo.y + floatY;
      const size = logo.size;
      const pulse = reducedMotion ? 1 : 0.96 + Math.sin(time * 0.001 + logo.phase) * 0.04;

      context.save();
      context.translate(x, y);
      context.rotate(logo.angle);
      context.scale(pulse, pulse);

      const glow = context.createRadialGradient(0, 0, size * 0.12, 0, 0, size * 0.82);
      glow.addColorStop(0, `rgba(${accentRgb}, ${isLight ? 0.15 : 0.18})`);
      glow.addColorStop(1, `rgba(${accentRgb}, 0)`);
      context.fillStyle = glow;
      context.fillRect(-size * 0.82, -size * 0.82, size * 1.64, size * 1.64);

      context.fillStyle = isLight
        ? `rgba(255, 255, 255, 0.78)`
        : 'rgba(18, 24, 38, 0.64)';
      context.strokeStyle = `rgba(${accentRgb}, ${isLight ? 0.5 : 0.42})`;
      context.lineWidth = 1.2;
      roundedRect(-size * 0.5, -size * 0.5, size, size, size * 0.22);
      context.fill();
      context.stroke();

      context.shadowBlur = 14;
      context.shadowColor = `rgba(${accentRgb}, ${isLight ? 0.22 : 0.34})`;
      context.strokeStyle = `rgba(${accentRgb}, ${isLight ? 0.88 : 0.78})`;
      context.fillStyle = `rgba(${accentRgb}, ${isLight ? 0.92 : 0.9})`;
      context.lineWidth = 2;

      if (logo.type === 'database') {
        drawDatabase(0, 0, size, accentRgb, isLight);
        context.font = `700 ${Math.round(size * 0.15)}px "Space Grotesk", sans-serif`;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(logo.label, 0, size * 0.37);
      } else if (logo.type === 'chip') {
        context.strokeRect(-size * 0.25, -size * 0.25, size * 0.5, size * 0.5);
        context.lineWidth = 1.4;
        [-0.17, 0, 0.17].forEach((offset) => {
          context.beginPath();
          context.moveTo(-size * 0.36, offset * size);
          context.lineTo(-size * 0.25, offset * size);
          context.moveTo(size * 0.25, offset * size);
          context.lineTo(size * 0.36, offset * size);
          context.moveTo(offset * size, -size * 0.36);
          context.lineTo(offset * size, -size * 0.25);
          context.moveTo(offset * size, size * 0.25);
          context.lineTo(offset * size, size * 0.36);
          context.stroke();
        });
      } else if (logo.type === 'network') {
        const nodes = [
          [-0.22, -0.16], [0.22, -0.16],
          [0, 0], [-0.22, 0.16], [0.22, 0.16],
        ];
        context.beginPath();
        nodes.forEach(([nx, ny], index) => {
          nodes.slice(index + 1).forEach(([mx, my]) => {
            if (Math.abs(nx - mx) + Math.abs(ny - my) < 0.5) {
              context.moveTo(nx * size, ny * size);
              context.lineTo(mx * size, my * size);
            }
          });
        });
        context.stroke();
        nodes.forEach(([nx, ny]) => {
          context.beginPath();
          context.arc(nx * size, ny * size, size * 0.045, 0, Math.PI * 2);
          context.fill();
        });
      } else if (logo.type === 'chart') {
        const bars = [0.16, 0.28, 0.39];
        bars.forEach((barHeight, index) => {
          context.fillRect(
            (-0.24 + index * 0.16) * size,
            (0.22 - barHeight) * size,
            size * 0.09,
            barHeight * size,
          );
        });
        context.beginPath();
        context.moveTo(-size * 0.28, size * 0.22);
        context.lineTo(-size * 0.28, -size * 0.28);
        context.stroke();
      } else if (logo.type === 'code') {
        context.beginPath();
        context.moveTo(-size * 0.12, -size * 0.17);
        context.lineTo(-size * 0.28, 0);
        context.lineTo(-size * 0.12, size * 0.17);
        context.moveTo(size * 0.12, -size * 0.17);
        context.lineTo(size * 0.28, 0);
        context.lineTo(size * 0.12, size * 0.17);
        context.moveTo(size * 0.06, -size * 0.22);
        context.lineTo(-size * 0.06, size * 0.22);
        context.stroke();
      } else if (logo.type === 'binary') {
        context.font = `700 ${Math.round(size * 0.22)}px "JetBrains Mono", monospace`;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(logo.label, 0, 0);
      } else if (logo.type === 'data') {
        context.beginPath();
        context.moveTo(-size * 0.27, size * 0.18);
        context.lineTo(-size * 0.27, -size * 0.18);
        context.lineTo(-size * 0.08, -size * 0.18);
        context.lineTo(-size * 0.08, size * 0.18);
        context.moveTo(size * 0.03, size * 0.18);
        context.lineTo(size * 0.03, -size * 0.05);
        context.lineTo(size * 0.22, -size * 0.05);
        context.lineTo(size * 0.22, size * 0.18);
        context.stroke();
      } else {
        context.font = `800 ${Math.round(size * 0.26)}px "Space Grotesk", sans-serif`;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(logo.label, 0, 0);
      }

      context.shadowBlur = 0;
      context.restore();
    };

    const drawFrame = (time) => {
      const isLight = document.body.classList.contains('light');
      const accentRgb = getComputedStyle(document.documentElement)
        .getPropertyValue(isLight ? '--accent-dark-rgb' : '--accent-rgb')
        .trim() || '245, 197, 24';
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.influence = 0;
        if (pointer.active && !reducedMotion) {
          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const distance = Math.hypot(dx, dy);
          const influenceRadius = 240;
          if (distance > 0 && distance < influenceRadius) {
            const strength = 1 - distance / influenceRadius;
            particle.influence = strength;
            particle.vx += (dx / distance) * strength * 0.012;
            particle.vy += (dy / distance) * strength * 0.012;
            particle.vx *= 0.992;
            particle.vy *= 0.992;
          }
        }
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        }
      });

      const networkDistance = clamp(width * 0.15, 150, 230);
      const degrees = Array(particles.length).fill(0);
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const distance = Math.hypot(
            particles[i].x - particles[j].x,
            particles[i].y - particles[j].y,
          );
          if (
            distance < networkDistance
            && degrees[i] < 3
            && degrees[j] < 3
          ) {
            const fade = 1 - distance / networkDistance;
            context.beginPath();
            context.moveTo(particles[i].x, particles[i].y);
            context.lineTo(particles[j].x, particles[j].y);
            context.strokeStyle = `rgba(${accentRgb}, ${0.08 + fade * 0.14})`;
            context.lineWidth = 0.75;
            context.stroke();
            degrees[i] += 1;
            degrees[j] += 1;
          }
        }
      }

      particles.forEach((particle) => {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${accentRgb}, ${0.16 + particle.influence * 0.44})`;
        context.shadowBlur = particle.influence * 8;
        context.shadowColor = `rgba(${accentRgb}, 0.55)`;
        context.fill();
        context.shadowBlur = 0;
      });

      logos.forEach((logo) => {
        if (!reducedMotion) {
          logo.x += logo.vx;
          logo.y += logo.vy;
          logo.angle += logo.spin;
          if (logo.x < logo.size * 0.7 || logo.x > width - logo.size * 0.7) logo.vx *= -1;
          if (logo.y < logo.size * 0.7 || logo.y > height - logo.size * 0.7) logo.vy *= -1;
          logo.x = clamp(logo.x, logo.size * 0.7, width - logo.size * 0.7);
          logo.y = clamp(logo.y, logo.size * 0.7, height - logo.size * 0.7);
        }
        drawLogo(logo, time, isLight, accentRgb);
      });

      if (pointer.active) {
        const nearbyParticles = particles
          .filter((particle) => particle.influence > 0)
          .sort((first, second) => second.influence - first.influence)
          .slice(0, 24);
        nearbyParticles.forEach((particle) => {
          context.beginPath();
          context.moveTo(pointer.x, pointer.y);
          context.lineTo(particle.x, particle.y);
          context.strokeStyle = `rgba(${accentRgb}, ${0.08 + particle.influence * 0.22})`;
          context.lineWidth = 0.8 + particle.influence * 0.6;
          context.stroke();
        });

        const nearLogos = logos.filter((logo) => (
          Math.hypot(logo.x - pointer.x, logo.y - pointer.y) < 180
        ));
        nearLogos.forEach((logo) => {
          context.beginPath();
          context.moveTo(pointer.x, pointer.y);
          context.lineTo(logo.x, logo.y);
          context.strokeStyle = `rgba(${accentRgb}, 0.16)`;
          context.lineWidth = 1;
          context.setLineDash([3, 7]);
          context.stroke();
          context.setLineDash([]);
        });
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
