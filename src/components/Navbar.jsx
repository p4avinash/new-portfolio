import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { links } from '../data';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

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
            {/* Tiny sprout leaf peaking out */}
            <svg
              viewBox='0 0 10 10'
              width='8'
              height='8'
              className='absolute -top-1 -right-1 text-[#3A6B4F] transition-transform duration-300 group-hover:rotate-12'
            >
              <path d='M 0 10 C 2 5, 8 4, 10 0 C 8 6, 4 8, 0 10 Z' fill='currentColor' />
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

                  {/* Botanical Vines & Leaves ANIMATED ON HOVER (growing & blooming, not shifting) */}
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
                              stroke='#2D5A43'
                              strokeWidth='1.3'
                              strokeLinecap='round'
                              vectorEffect='non-scaling-stroke'
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 0.28, ease: 'easeOut' }}
                            />
                          </svg>
                          {/* Central sprout leaves budding upward from the growing vine */}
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
                            viewBox='0 0 16 12'
                            className='absolute -bottom-0.5 w-3 h-2 text-[#3A6B4F] overflow-visible'
                          >
                            <path
                              d='M 8 10 C 6 6, 3 5, 2 8 C 4 10, 7 11, 8 10 Z'
                              fill='#4E8362'
                            />
                            <path
                              d='M 8 10 C 10 6, 13 5, 14 8 C 12 10, 9 11, 8 10 Z'
                              fill='#3A6B4F'
                            />
                            <circle cx='8' cy='4' r='1' fill='#E8838B' />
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
                              stroke='#3A6B4F'
                              strokeWidth='1.1'
                              strokeLinecap='round'
                              vectorEffect='non-scaling-stroke'
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 0.28, delay: 0.05, ease: 'easeOut' }}
                            />
                          </svg>
                        </div>

                        {/* 3. Top-right corner branch climbing & blooming */}
                        <div className='absolute -top-2.5 -right-2 w-5 h-5 pointer-events-none select-none overflow-visible'>
                          <svg viewBox='0 0 20 20' className='w-full h-full overflow-visible'>
                            {/* Climbing twig / vine */}
                            <motion.path
                              d='M 3 17 C 5 11, 9 7, 15 3'
                              fill='none'
                              stroke='#2D5A43'
                              strokeWidth='1.4'
                              strokeLinecap='round'
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 0.25, delay: 0.06, ease: 'easeOut' }}
                            />
                            {/* Sprouting leaf on vine */}
                            <motion.path
                              d='M 7 11 C 6 7, 11 6, 12 9 C 12 12, 9 12, 7 11 Z'
                              fill='#3A6B4F'
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                delay: 0.16,
                                duration: 0.2,
                                type: 'spring',
                                stiffness: 450,
                                damping: 20,
                              }}
                              style={{ transformOrigin: '7px 11px' }}
                            />
                            {/* Miniature blooming flower bud at stem tip */}
                            <motion.g
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: [0, 1.3, 1], opacity: 1 }}
                              transition={{ delay: 0.2, duration: 0.28, ease: 'easeOut' }}
                              style={{ transformOrigin: '15px 3px' }}
                            >
                              <circle cx='15' cy='3' r='2.2' fill='#E8838B' />
                              <circle cx='15' cy='3' r='0.8' fill='#FFF5F5' />
                              <path
                                d='M 14 4.5 C 13.5 5.5, 14.5 5.5, 15 4.5 Z'
                                fill='#2D5A43'
                              />
                            </motion.g>
                          </svg>
                        </div>

                        {/* 4. Bottom-left corner curling vine & tender leaves */}
                        <div className='absolute -bottom-2 -left-2 w-5 h-5 pointer-events-none select-none overflow-visible'>
                          <svg viewBox='0 0 20 20' className='w-full h-full overflow-visible'>
                            {/* Curving vine creeping out */}
                            <motion.path
                              d='M 17 3 C 12 8, 8 12, 3 16'
                              fill='none'
                              stroke='#2D5A43'
                              strokeWidth='1.4'
                              strokeLinecap='round'
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 0.25, delay: 0.04, ease: 'easeOut' }}
                            />
                            {/* First sprouting leaf */}
                            <motion.path
                              d='M 10 11 C 7 11, 6 14, 8 16 C 10 16, 11 13, 10 11 Z'
                              fill='#4E8362'
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                delay: 0.14,
                                duration: 0.2,
                                type: 'spring',
                                stiffness: 450,
                                damping: 20,
                              }}
                              style={{ transformOrigin: '10px 11px' }}
                            />
                            {/* Second smaller leaf */}
                            <motion.path
                              d='M 12 8 C 14 6, 17 7, 16 9 C 15 10, 13 9, 12 8 Z'
                              fill='#3A6B4F'
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                delay: 0.18,
                                duration: 0.2,
                                type: 'spring',
                                stiffness: 450,
                                damping: 20,
                              }}
                              style={{ transformOrigin: '12px 8px' }}
                            />
                          </svg>
                        </div>

                        {/* 5. Top-left corner tiny climbing sprout */}
                        <div className='absolute -top-1.5 -left-1 w-3.5 h-3.5 pointer-events-none select-none overflow-visible'>
                          <svg viewBox='0 0 14 14' className='w-full h-full overflow-visible'>
                            <motion.path
                              d='M 12 12 C 8 8, 5 6, 2 5'
                              fill='none'
                              stroke='#2D5A43'
                              strokeWidth='1.2'
                              strokeLinecap='round'
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 0.22, delay: 0.08, ease: 'easeOut' }}
                            />
                            <motion.circle
                              cx='2'
                              cy='5'
                              r='1.2'
                              fill='#4E8362'
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.18, duration: 0.2 }}
                            />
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
                      {/* Leaf & vine sprout indicator */}
                      <svg viewBox='0 0 24 24' width='18' height='18' fill='none' className='overflow-visible'>
                        <path
                          d='M 4 20 C 7 14, 11 9, 18 5'
                          stroke='#2D5A43'
                          strokeWidth='1.8'
                          strokeLinecap='round'
                        />
                        <path
                          d='M 9 14 C 7 11, 10 9, 13 11 C 13 14, 11 15, 9 14 Z'
                          fill='#3A6B4F'
                        />
                        <path
                          d='M 13 9 C 14 6, 18 7, 17 10 C 16 11, 14 10, 13 9 Z'
                          fill='#4E8362'
                        />
                        <circle cx='18' cy='5' r='2.2' fill='#E8838B' />
                        <circle cx='18' cy='5' r='0.8' fill='#FAF9F5' />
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