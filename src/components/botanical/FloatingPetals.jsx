import { useEffect, useRef } from 'react';

const PETAL_COLORS = [
  'rgba(232, 131, 139, 0.6)',  // Wild Rose Pink
  'rgba(247, 204, 208, 0.65)', // Soft Cherry Blossom
  'rgba(184, 169, 201, 0.55)', // Lavender
  'rgba(231, 116, 89, 0.55)',  // Coral Poppy
  'rgba(254, 252, 248, 0.7)',  // White Jasmine
];

const POLLEN_COLOR = 'rgba(245, 208, 127, 0.7)';

const FloatingPetals = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Respect user's motion preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let animationFrameId;
    let isVisible = true;
    let isScrolling = false;
    let scrollTimeout = null;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();

    // Gentle particle count (optimized for buttery 60fps)
    const particleCount = window.innerWidth < 768 ? 8 : 14;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      const isPollen = i % 3 === 0;
      particles.push({
        isPollen,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: isPollen ? Math.random() * 1.8 + 1 : Math.random() * 6 + 5,
        color: isPollen ? POLLEN_COLOR : PETAL_COLORS[i % PETAL_COLORS.length],
        speedY: isPollen ? Math.random() * 0.35 + 0.15 : Math.random() * 0.6 + 0.25,
        speedX: Math.random() * 0.4 - 0.2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.015,
        oscillationSpeed: Math.random() * 0.015 + 0.008,
        oscillationDistance: Math.random() * 1.2 + 0.4,
        oscillationAngle: Math.random() * Math.PI * 2,
      });
    }

    // Animation Loop
    const render = () => {
      if (!isVisible) return;

      // When rapidly scrolling, throttle redrawing to keep scrolling at 60fps
      if (!isScrolling) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          p.y += p.speedY;
          p.oscillationAngle += p.oscillationSpeed;
          p.x += Math.sin(p.oscillationAngle) * p.oscillationDistance + p.speedX;
          p.rotation += p.rotationSpeed;

          // Wrap around borders
          if (p.y > canvas.height + 15) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
          }
          if (p.x > canvas.width + 15) {
            p.x = -10;
          } else if (p.x < -15) {
            p.x = canvas.width + 10;
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.isPollen) {
            // Lightweight pollen dot (no CPU shadowBlur)
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Lightweight organic petal ellipse shape
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.5, p.size, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Scroll throttle: yield full rendering thread during scroll gestures
    const handleScroll = () => {
      isScrolling = true;
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
      }, 100);
    };

    // Resize handler
    const handleResize = () => {
      setCanvasSize();
    };

    // Pause when page is hidden
    const handleVisibilityChange = () => {
      if (document.hidden) {
        isVisible = false;
        cancelAnimationFrame(animationFrameId);
      } else {
        isVisible = true;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (scrollTimeout) clearTimeout(scrollTimeout);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className='fixed inset-0 pointer-events-none z-10 select-none'
      style={{ opacity: 0.8, willChange: 'transform' }}
      aria-hidden='true'
    />
  );
};

export default FloatingPetals;
