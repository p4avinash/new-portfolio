import { useEffect, useRef } from 'react';

const PETAL_PALETTES = [
  'rgba(244, 162, 175, 0.65)', // Sakura Blush Pink
  'rgba(232, 131, 139, 0.6)',  // Wild Rose Pink
  'rgba(255, 238, 242, 0.72)', // Soft Petal White
  'rgba(196, 181, 224, 0.55)', // Soft Lavender
  'rgba(248, 181, 165, 0.6)',  // Warm Peach Coral
  'rgba(254, 252, 248, 0.75)', // Jasmine Cream
  'rgba(142, 194, 162, 0.45)', // Tender Sprout Green
];

const POLLEN_PALETTES = [
  'rgba(246, 213, 122, 0.75)', // Sunlit Golden Pollen
  'rgba(243, 193, 100, 0.7)',  // Warm Amber Dust
];

const FloatingPetals = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Respect user's reduced-motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let animationFrameId;
    let isVisible = true;

    // Track dimensions
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setCanvasSize();

    // High density yet ultra-lightweight particle count (~0.03ms per frame)
    const isMobile = width < 768;
    const particleCount = isMobile ? 18 : 36;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      const isPollen = i % 4 === 0;
      particles.push({
        isPollen,
        x: Math.random() * width,
        y: Math.random() * height,
        size: isPollen ? Math.random() * 1.6 + 0.9 : Math.random() * 6.5 + 5.5,
        color: isPollen
          ? POLLEN_PALETTES[i % POLLEN_PALETTES.length]
          : PETAL_PALETTES[i % PETAL_PALETTES.length],
        speedY: isPollen ? Math.random() * 0.4 + 0.15 : Math.random() * 0.65 + 0.3,
        speedX: Math.random() * 0.3 - 0.15,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.018,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: Math.random() * 0.025 + 0.01,
        oscillationSpeed: Math.random() * 0.016 + 0.008,
        oscillationDistance: Math.random() * 1.4 + 0.5,
        oscillationAngle: Math.random() * Math.PI * 2,
      });
    }

    // High-performance render loop using native ellipse (zero save/restore overhead)
    const render = () => {
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.y += p.speedY;
        p.oscillationAngle += p.oscillationSpeed;
        p.x += Math.sin(p.oscillationAngle) * p.oscillationDistance + p.speedX;
        p.rotation += p.rotationSpeed;
        p.flip += p.flipSpeed;

        // Wrap around viewport boundaries seamlessly
        if (p.y > height + 20) {
          p.y = -15;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) {
          p.x = -15;
        } else if (p.x < -20) {
          p.x = width + 15;
        }

        ctx.fillStyle = p.color;
        ctx.beginPath();

        if (p.isPollen) {
          // Circular glistening pollen speck
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        } else {
          // 3D-tumbling organic botanical petal (width naturally scales as it flips in wind)
          const rx = Math.max(1.2, p.size * 0.48 * Math.abs(Math.cos(p.flip)));
          const ry = p.size;
          ctx.ellipse(p.x, p.y, rx, ry, p.rotation, 0, Math.PI * 2);
        }

        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Resize handler (debounced)
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setCanvasSize();
      }, 150);
    };

    // Pause animation when tab is in background to save battery
    const handleVisibilityChange = () => {
      if (document.hidden) {
        isVisible = false;
        cancelAnimationFrame(animationFrameId);
      } else {
        isVisible = true;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className='fixed inset-0 pointer-events-none z-10 select-none'
      style={{ opacity: 0.85 }}
      aria-hidden='true'
    />
  );
};

export default FloatingPetals;
