import { useRef } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * 3D tilt wrapper. The card follows the mouse in 3D space.
 * Children can use the .depth-1 / .depth-2 / .depth-3 classes to float above the card.
 * Put visual styles (rounded, bg, border) in `className`.
 */
export default function Tilt3D({ children, className = '', max = 9, scale = 1.02 }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.transform = `rotateX(${(0.5 - py) * max * 2}deg) rotateY(${
      (px - 0.5) * max * 2
    }deg) scale(${scale})`;
    el.style.setProperty('--gx', `${px * 100}%`);
    el.style.setProperty('--gy', `${py * 100}%`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  };

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`tilt-card h-full ${className}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
      </div>
    </div>
  );
}
