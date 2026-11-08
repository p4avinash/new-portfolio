import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ZenSakura, ZenDaisy, ZenLeaf } from './ZenflowBotanical';

const BLOOM_PALETTES = ['rose', 'sakura', 'lavender', 'coral', 'golden', 'jasmine'];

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
    const color = BLOOM_PALETTES[Math.floor(Math.random() * BLOOM_PALETTES.length)];
    const type = Math.random() > 0.4 ? 'sakura' : 'daisy';
    const rotation = Math.random() * 360;

    setBlooms((prev) => [
      ...prev.slice(-6), // Keep at most 7 blossoms at once
      { id, x: e.clientX, y: e.clientY, color, type, rotation },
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
            initial={{ scale: 0.1, opacity: 0, y: 0, rotate: bloom.rotation - 25 }}
            animate={{
              scale: [0.1, 1.25, 1],
              opacity: [0, 1, 1],
              y: -16,
              rotate: bloom.rotation,
            }}
            exit={{ scale: 0.85, opacity: 0, y: -30, transition: { duration: 0.5 } }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: bloom.x - 22,
              top: bloom.y - 22,
              width: 44,
              height: 44,
            }}
          >
            <svg viewBox='-22 -22 44 44' width='44' height='44' className='overflow-visible'>
              {/* Little Green Leaves at base */}
              <ZenLeaf cx={0} cy={0} scale={0.7} rotate={40} />
              <ZenLeaf cx={0} cy={0} scale={0.6} rotate={-140} />

              {/* Zenflow Sculpted Blossom */}
              {bloom.type === 'daisy' ? (
                <ZenDaisy cx={0} cy={0} scale={0.8} color={bloom.color} />
              ) : (
                <ZenSakura cx={0} cy={0} scale={0.8} color={bloom.color} />
              )}
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ClickBloomEffect;
