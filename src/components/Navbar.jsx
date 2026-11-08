import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { links } from '../data';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { ZenSakura, ZenLeaf, ZenTendril } from './botanical/ZenflowBotanical';
import { ZEN_GREENS } from './botanical/zenflowTheme';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredTab, setHoveredTab] = useState(null);
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash;
      if (links.some((l) => l.href === hash)) {
        return hash;
      }
    }
    return '#home';
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Check if scrolled near the bottom of page -> highlight last tab
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveTab(links[links.length - 1].href);
        return;
      }

      // Scroll spy: identify current section from top to bottom
      const sectionIds = links.map((link) => link.href.replace('#', ''));
      const navOffset = 140;

      let currentSection = '#home';
      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= navOffset) {
            currentSection = `#${sectionIds[i]}`;
          }
        }
      }
      setActiveTab(currentSection);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabClick = (href) => {
    setActiveTab(href);
    if (isOpen) {
      setIsOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#E4DFD3] shadow-subtle py-3'
          : 'bg-[#FAF9F5]/75 backdrop-blur-sm border-b border-[#EFECE3] py-4'
      }`}
    >
      <div className='align-element flex justify-between items-center'>
        {/* Brand Logo with Sprout Accent */}
        <motion.a
          href='#home'
          onClick={() => handleTabClick('#home')}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className='group flex items-center gap-2.5 text-xl sm:text-2xl font-bold tracking-tight text-[#1A2920] focus-ring rounded-lg px-1'
        >
          <span className='relative w-8 h-8 rounded-lg bg-[#2D5A43]/10 border border-[#2D5A43]/25 flex items-center justify-center text-[#2D5A43] font-mono font-semibold text-sm group-hover:bg-[#2D5A43]/20 group-hover:border-[#2D5A43]/40 transition-all duration-200 shadow-subtle'>
            <span>A</span>
            {/* Zenflow sculpted sprout leaf peaking out */}
            <svg
              viewBox='-6 -6 12 12'
              width='10'
              height='10'
              className='absolute -top-1 -right-1 text-[#3A6B4F] transition-transform duration-300 group-hover:rotate-12 overflow-visible'
            >
              <ZenLeaf cx={0} cy={0} scale={0.42} rotate={-30} />
            </svg>
          </span>
          <span>
            Avinash<span className='text-[#2D5A43] font-mono font-medium'>.dev</span>
          </span>
        </motion.a>

        {/* Desktop Navigation */}
        <div className='hidden md:flex items-center gap-x-4'>
          <div
            onMouseLeave={() => setHoveredTab(null)}
            className='relative flex items-center gap-x-1 bg-[#F3EFE6] p-1 rounded-full border border-[#E4DFD3] shadow-subtle'
          >
            {links.map((link) => {
              const { id, href, text } = link;
              const isHovered = hoveredTab === href;
              const isActive = activeTab === href;

              return (
                <motion.a
                  key={id}
                  href={href}
                  onMouseEnter={() => setHoveredTab(href)}
                  onClick={() => handleTabClick(href)}
                  className={`relative capitalize text-xs sm:text-sm font-medium tracking-normal transition-colors duration-150 py-1.5 px-3.5 rounded-full focus-ring select-none z-10 ${
                    isHovered
                      ? 'text-[#1A2920] font-semibold'
                      : isActive
                      ? 'text-[#2D5A43] font-semibold'
                      : 'text-[#455A4E] hover:text-[#1A2920]'
                  }`}
                >
                  <span className='relative z-10'>{text}</span>

                  {/* Subtle active sprout dot when no tab is hovered */}
                  {isActive && !hoveredTab && (
                    <span className='absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#2D5A43]/80' />
                  )}

                  {/* Botanical Vines & Flowers ANIMATED ON HOVER (Zenflow Living Bloom) */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        key={`hover-pill-${href}`}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className='absolute inset-0 bg-white rounded-full border border-[#2D5A43]/30 shadow-sm -z-10'
                      >
                        {/* 1. Underside winding vine that draws from left to right */}
                        <div className='absolute -bottom-1 left-2 right-2 h-2.5 pointer-events-none overflow-visible flex items-center justify-center'>
                          <svg
                            className='w-full h-full overflow-visible'
                            viewBox='0 0 100 10'
                            preserveAspectRatio='none'
                          >
                            <motion.path
                              d='M 2 5 Q 25 1, 50 6 T 98 4'
                              fill='none'
                              stroke={ZEN_GREENS.stemDark}
                              strokeWidth='1.3'
                              strokeLinecap='round'
                              vectorEffect='non-scaling-stroke'
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 0.28, ease: 'easeOut' }}
                            />
                          </svg>
                          {/* Central sculpted sprout budding upward from the growing vine */}
                          <motion.svg
                            initial={{ scale: 0, opacity: 0, y: 3 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            transition={{
                              delay: 0.14,
                              duration: 0.22,
                              type: 'spring',
                              stiffness: 450,
                              damping: 20,
                            }}
                            viewBox='-8 -8 16 16'
                            className='absolute -bottom-0.5 w-4 h-3 overflow-visible'
                          >
                            <ZenLeaf cx={0} cy={0} scale={0.4} rotate={-35} />
                          </motion.svg>
                        </div>

                        {/* 2. Top edge vine that crawls across */}
                        <div className='absolute -top-1 left-2 right-2 h-2 pointer-events-none overflow-visible'>
                          <svg
                            className='w-full h-full overflow-visible'
                            viewBox='0 0 100 8'
                            preserveAspectRatio='none'
                          >
                            <motion.path
                              d='M 98 4 Q 75 7, 50 2 T 2 4'
                              fill='none'
                              stroke={ZEN_GREENS.stemLight}
                              strokeWidth='1.1'
                              strokeLinecap='round'
                              vectorEffect='non-scaling-stroke'
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 0.28, delay: 0.05, ease: 'easeOut' }}
                            />
                          </svg>
                        </div>

                        {/* 3. Top-right corner branch climbing & blooming Zenflow blossom */}
                        <div className='absolute -top-2.5 -right-2 w-5 h-5 pointer-events-none select-none overflow-visible'>
                          <svg viewBox='-10 -10 24 24' className='w-full h-full overflow-visible'>
                            {/* Climbing twig / vine */}
                            <motion.path
                              d='M -6 14 C -4 8, 0 4, 6 0'
                              fill='none'
                              stroke={ZEN_GREENS.stemDark}
                              strokeWidth='1.4'
                              strokeLinecap='round'
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 0.25, delay: 0.06, ease: 'easeOut' }}
                            />
                            {/* Sprouting leaf on vine */}
                            <motion.g
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                delay: 0.16,
                                duration: 0.2,
                                type: 'spring',
                                stiffness: 450,
                                damping: 20,
                              }}
                            >
                              <ZenLeaf cx={-2} cy={8} scale={0.42} rotate={-25} />
                            </motion.g>
                            {/* ZenSakura Blooming Flower at stem tip */}
                            <motion.g
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: [0, 1.3, 1], opacity: 1 }}
                              transition={{ delay: 0.2, duration: 0.28, ease: 'easeOut' }}
                            >
                              <ZenSakura cx={6} cy={0} scale={0.42} color='rose' />
                            </motion.g>
                          </svg>
                        </div>

                        {/* 4. Bottom-left corner curling vine & tender ZenLeaf */}
                        <div className='absolute -bottom-2 -left-2 w-5 h-5 pointer-events-none select-none overflow-visible'>
                          <svg viewBox='-10 -10 24 24' className='w-full h-full overflow-visible'>
                            {/* Curving vine creeping out */}
                            <motion.path
                              d='M 12 -4 C 7 1, 3 5, -2 9'
                              fill='none'
                              stroke={ZEN_GREENS.stemDark}
                              strokeWidth='1.4'
                              strokeLinecap='round'
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 0.25, delay: 0.04, ease: 'easeOut' }}
                            />
                            {/* First sprouting ZenLeaf */}
                            <motion.g
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                delay: 0.14,
                                duration: 0.2,
                                type: 'spring',
                                stiffness: 450,
                                damping: 20,
                              }}
                            >
                              <ZenLeaf cx={3} cy={4} scale={0.42} rotate={135} />
                            </motion.g>
                            {/* Second tendril curl */}
                            <motion.g
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                delay: 0.18,
                                duration: 0.2,
                                type: 'spring',
                                stiffness: 450,
                                damping: 20,
                              }}
                            >
                              <ZenTendril cx={-2} cy={9} scale={0.6} rotate={-45} />
                            </motion.g>
                          </svg>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className='md:hidden flex items-center gap-2'>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className='p-2 text-[#455A4E] hover:text-[#1A2920] hover:bg-[#F3EFE6] rounded-lg focus-ring transition-colors'
            aria-label='Toggle navigation menu'
            aria-expanded={isOpen}
          >
            {isOpen ? <HiX className='h-6 w-6' /> : <HiMenuAlt3 className='h-6 w-6' />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className='md:hidden bg-[#FAF9F5] border-b border-[#E4DFD3] px-6 py-4 space-y-1 shadow-dropdown overflow-hidden'
          >
            {links.map((link) => {
              const { id, href, text } = link;
              const isActive = activeTab === href;
              return (
                <a
                  key={id}
                  href={href}
                  onClick={() => handleTabClick(href)}
                  className={`flex items-center justify-between capitalize text-sm font-medium px-3.5 py-2.5 rounded-lg transition-all duration-150 focus-ring ${
                    isActive
                      ? 'bg-[#2D5A43]/10 text-[#1A2920] font-semibold border-l-[3px] border-[#2D5A43]'
                      : 'text-[#455A4E] hover:text-[#2D5A43] hover:bg-[#F3EFE6]'
                  }`}
                >
                  <span>{text}</span>
                  {isActive && (
                    <span className='flex items-center gap-1.5 text-[#2D5A43]'>
                      {/* Zenflow Leaf & blossom indicator */}
                      <svg viewBox='-12 -12 24 24' width='20' height='20' className='overflow-visible'>
                        <ZenLeaf cx={-4} cy={4} scale={0.5} rotate={-45} />
                        <ZenSakura cx={4} cy={-2} scale={0.42} color='rose' />
                      </svg>
                    </span>
                  )}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
