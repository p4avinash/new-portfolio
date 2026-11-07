import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { links } from '../data';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
          <div className='flex items-center gap-x-1 bg-[#F3EFE6] p-1 rounded-full border border-[#E4DFD3] shadow-subtle'>
            {links.map((link) => {
              const { id, href, text } = link;
              return (
                <motion.a
                  key={id}
                  href={href}
                  whileHover={{ y: -1 }}
                  className='relative capitalize text-xs sm:text-sm font-medium tracking-normal text-[#455A4E] hover:text-[#1A2920] hover:bg-white transition-all duration-150 py-1.5 px-3.5 rounded-full focus-ring group/navlink'
                >
                  <span>{text}</span>
                  {/* Subtle blooming dot on hover */}
                  <span className='absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#E8838B] opacity-0 group-hover/navlink:opacity-100 transition-opacity' />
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
              return (
                <a
                  key={id}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className='block capitalize text-sm font-medium text-[#455A4E] hover:text-[#2D5A43] hover:bg-[#F3EFE6] px-3 py-2 rounded-lg transition-colors focus-ring'
                >
                  {text}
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
