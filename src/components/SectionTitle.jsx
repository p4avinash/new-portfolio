/* eslint-disable react/prop-types */
import { motion } from 'framer-motion';

const SectionTitle = ({ text, subtitle, color = 'rose' }) => {
  const accentFlower = color === 'lavender' ? '#9B88B4' : '#E8838B';
  const accentLight = color === 'lavender' ? '#D4C5E2' : '#F7CCD0';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className='flex flex-col items-start gap-2.5 mb-12 border-b border-[#E4DFD3] pb-5 relative w-full'
    >
      {subtitle && (
        <span className='inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#2D5A43] bg-[#2D5A43]/10 px-3 py-1 rounded-full border border-[#2D5A43]/20 shadow-subtle'>
          <svg viewBox='0 0 16 16' width='12' height='12' fill='none' className='shrink-0'>
            <path
              d='M 8 14 C 8 9, 3 8, 2 3 C 7 3, 8 7, 8 14 Z'
              fill='#2D5A43'
            />
            <path
              d='M 8 14 C 8 8, 13 7, 14 2 C 9 2, 8 6, 8 14 Z'
              fill='#4E8362'
            />
          </svg>
          <span>{subtitle}</span>
        </span>
      )}

      <div className='flex items-center justify-between w-full'>
        <h2 className='text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1A2920] capitalize flex items-center gap-3'>
          {/* Animated Sprouting Vine Pillar */}
          <div className='relative flex items-center justify-center shrink-0 w-3 h-8'>
            <motion.span
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className='w-1.5 h-8 bg-gradient-to-t from-[#2D5A43] to-[#4E8362] rounded-full inline-block origin-bottom'
            />
            {/* Sprout leaf */}
            <svg
              viewBox='0 0 12 12'
              width='10'
              height='10'
              className='absolute -top-1.5 -right-1 text-[#4E8362]'
            >
              <path d='M 0 10 C 2 5, 8 4, 10 0 C 8 6, 4 8, 0 10 Z' fill='currentColor' />
            </svg>
          </div>
          <span>{text}</span>
        </h2>

        {/* Delicate decorative botanical sprig at far right */}
        <div className='hidden sm:block pointer-events-none select-none opacity-80'>
          <svg width='60' height='24' viewBox='0 0 60 24' fill='none'>
            <path
              d='M 0 12 C 20 8, 40 16, 56 12'
              stroke='#3A6B4F'
              strokeWidth='1.5'
              strokeLinecap='round'
            />
            <circle cx='56' cy='12' r='4' fill={accentLight} stroke={accentFlower} strokeWidth='0.8' />
            <circle cx='56' cy='12' r='1.5' fill='#F3D17A' />
            <path d='M 24 10 C 26 5, 33 5, 34 8 C 30 11, 26 12, 24 10 Z' fill='#3A6B4F' />
          </svg>
        </div>
      </div>
    </motion.div>
  );
};

export default SectionTitle;
