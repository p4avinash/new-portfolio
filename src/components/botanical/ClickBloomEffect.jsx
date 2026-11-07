import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const BLOOM_COLORS = [
  { petal: '#E8838B', light: '#F7CCD0', center: '#F3D17A' }, // Wild Rose
  { petal: '#9B88B4', light: '#D4C5E2', center: '#FBE89B' }, // Lavender
  { petal: '#E77459', light: '#F8B5A5', center: '#F7E7A6' }, // Coral Poppy
  { petal: '#E8B86D', light: '#FBE1A6', center: '#E77459' }, // Golden Primrose
  { petal: '#FEFCF8', light: '#FFFFFF', center: '#E8B86D' }, // Jasmine
];

const ClickBloomEffect = () => {
  const [blooms, setBlooms] = useState([]);

  const handleClick = useCallback((e) => {
    // Avoid triggering on interactive elements or text selection
    const isInteractive = e.target.closest(
      'button, a, input, select, textarea, [role="button"], label, iframe, .focus-ring'
    );
    if (isInteractive) return;

    if (window.getSelection && window.getSelection().toString().length > 0) return;

    const id = Date.now() + Math.random();
    const color = BLOOM_COLORS[Math.floor(Math.random() * BLOOM_COLORS.length)];
    const rotation = Math.random() * 360;

    setBlooms((prev) => [
      ...prev.slice(-6), // Keep at most 7 blossoms at once
      { id, x: e.clientX, y: e.clientY, color, rotation },
    ]);

    // Remove blossom after animation
    setTimeout(() => {
      setBlooms((prev) => prev.filter((b) => b.id !== id));
    }, 2200);
  }, []);

  useEffect(() => {
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [handleClick]);

  return (
    <div className='fixed inset-0 pointer-events-none z-50 overflow-hidden select-none' aria-hidden='true'>
      <AnimatePresence>
        {blooms.map((bloom) => (
          <motion.div
            key={bloom.id}
            initial={{ scale: 0.1, opacity: 0, y: 0, rotate: bloom.rotation - 20 }}
            animate={{
              scale: [0.1, 1.15, 1],
              opacity: [0, 1, 1],
              y: -14,
              rotate: bloom.rotation,
            }}
            exit={{ scale: 0.85, opacity: 0, y: -28, transition: { duration: 0.5 } }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: bloom.x - 18,
              top: bloom.y - 18,
              width: 36,
              height: 36,
            }}
          >
            <svg viewBox='0 0 40 40' width='36' height='36' className='overflow-visible'>
              {/* Little Green Leaf at base */}
              <path
                d='M 20 20 C 14 26, 12 34, 18 36 C 24 34, 22 26, 20 20 Z'
                fill='#3A6B4F'
                opacity='0.8'
                transform='rotate(40 20 20)'
              />

              {/* 5 Petals */}
              {[0, 72, 144, 216, 288].map((angle, i) => (
                <path
                  key={i}
                  d='M 20 20 C 15 13, 14 5, 20 3 C 26 5, 25 13, 20 20 Z'
                  fill={bloom.color.light}
                  stroke={bloom.color.petal}
                  strokeWidth='0.8'
                  transform={`rotate(${angle} 20 20)`}
                />
              ))}

              {/* Golden Center Core */}
              <circle cx='20' cy='20' r='4' fill={bloom.color.center} />
              <circle cx='20' cy='20' r='1.8' fill='#B87C28' />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ClickBloomEffect;

