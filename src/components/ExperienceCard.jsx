/* eslint-disable react/prop-types */
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import BotanicalWrapper from './botanical/BotanicalWrapper';

const ExperienceCard = ({ role, company, location, period, type, signals, highlights, tech, isFirst }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className='relative pl-10 sm:pl-14 pb-14 last:pb-2 group'
    >
      {/* Living Vine Vertical Timeline Connector */}
      <div className='absolute left-3.5 top-5 -bottom-5 w-4 pointer-events-none select-none group-last:hidden'>
        <svg viewBox='0 0 16 200' className='w-4 h-full overflow-visible' preserveAspectRatio='none'>
          {/* Main vine stem */}
          <path
            d='M 8 0 C 4 50, 12 100, 8 150 C 4 180, 10 200, 8 200'
            fill='none'
            stroke='#3A6B4F'
            strokeWidth='2.2'
            strokeLinecap='round'
          />
          <path
            d='M 8 0 C 4 50, 12 100, 8 150 C 4 180, 10 200, 8 200'
            fill='none'
            stroke='#528567'
            strokeWidth='0.8'
            strokeLinecap='round'
          />
          {/* Sprouting leaves along the timeline vine */}
          <path d='M 8 45 C 13 40, 18 42, 20 48 C 14 50, 9 48, 8 45 Z' fill='#2D563E' />
          <path d='M 8 115 C 3 110, -2 112, -4 118 C 2 120, 7 118, 8 115 Z' fill='#4E8362' />
          <path d='M 8 165 C 13 160, 18 162, 20 168 C 14 170, 9 168, 8 165 Z' fill='#2D563E' />
        </svg>
      </div>

      {/* Milestone Blooming Flower Node */}
      <div className='absolute left-1 top-2.5 z-20 pointer-events-none'>
        <div className='relative w-7 h-7 flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-135 group-hover:rotate-12'>
          {isFirst && (
            <span className='absolute inset-0 rounded-full bg-[#E8838B]/25 animate-ping' />
          )}
          <svg viewBox='0 0 32 32' width='28' height='28' className='overflow-visible'>
            {/* Flower petals */}
            {[0, 72, 144, 216, 288].map((angle, i) => (
              <circle
                key={i}
                cx={16 + Math.cos((angle * Math.PI) / 180) * 7.5}
                cy={16 + Math.sin((angle * Math.PI) / 180) * 7.5}
                r='4.8'
                fill={isFirst ? '#F7CCD0' : '#EBE7DC'}
                stroke={isFirst ? '#E8838B' : '#708A7C'}
                strokeWidth='0.8'
              />
            ))}
            {/* Center golden seed */}
            <circle cx='16' cy='16' r='4' fill={isFirst ? '#F3D17A' : '#708A7C'} />
            <circle cx='16' cy='16' r='1.8' fill={isFirst ? '#D99839' : '#455A4E'} />
          </svg>
        </div>
      </div>

      {/* Card Content Container */}
      <BotanicalWrapper variant='subtle-ivy' density='low' blossomColor={isFirst ? 'rose' : 'lavender'}>
        <motion.article
          whileHover={{ y: -2 }}
          transition={{ duration: 0.2 }}
          className='bg-white p-6 sm:p-8 rounded-2xl border border-[#E4DFD3] space-y-4 shadow-card hover:shadow-card-hover hover:border-[#2D5A43]/40 transition-all duration-300'
        >
          {/* Header: Role & Period */}
          <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EFECE3] pb-4'>
            <div>
              <h3 className='text-xl sm:text-2xl font-bold text-[#1A2920] flex items-center gap-2.5 flex-wrap tracking-tight'>
                <span>{role}</span>
                <span className='text-[#2D5A43] font-semibold text-lg'>@ {company}</span>
                {type && (
                  <span className='text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-[#F3EFE6] text-[#455A4E] border border-[#E4DFD3]'>
                    {type}
                  </span>
                )}
              </h3>
              <div className='flex items-center gap-4 text-xs sm:text-sm text-[#455A4E] mt-1 font-medium'>
                <span className='flex items-center gap-1.5'>
                  <FaBriefcase className='text-[#2D5A43] h-3.5 w-3.5' />
                  {company}
                </span>
                <span className='flex items-center gap-1.5'>
                  <FaMapMarkerAlt className='text-[#2D5A43] h-3.5 w-3.5' />
                  {location}
                </span>
              </div>
            </div>

            <span className='inline-flex items-center gap-1.5 text-xs font-mono text-[#2D5A43] bg-[#2D5A43]/10 px-3 py-1.5 rounded-full border border-[#2D5A43]/20 self-start sm:self-center shadow-subtle'>
              <FaCalendarAlt className='h-3 w-3' />
              {period}
            </span>
          </div>

          {/* Seniority Signal Badges */}
          {signals && signals.length > 0 && (
            <div className='flex flex-wrap gap-1.5 pt-1'>
              {signals.map((signal, idx) => (
                <span
                  key={idx}
                  className='text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-[#F3EFE6] text-[#2D5A43] border border-[#E4DFD3]'
                >
                  {signal}
                </span>
              ))}
            </div>
          )}

          {/* Highlights List with Botanical Leaf Bullets */}
          <ul className='space-y-2.5 pt-2 text-[#1A2920] text-sm sm:text-base leading-relaxed'>
            {highlights.map((point, index) => (
              <li key={index} className='flex items-start gap-3 group/item'>
                <svg
                  viewBox='0 0 16 16'
                  width='14'
                  height='14'
                  className='text-[#2D5A43] shrink-0 mt-1 transition-transform group-hover/item:scale-125'
                >
                  <path d='M 3 13 C 3 8, 8 7, 13 3 C 13 8, 8 13, 3 13 Z' fill='currentColor' />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Technologies Badge Pills */}
          {tech && tech.length > 0 && (
            <div className='pt-4 border-t border-[#EFECE3] flex flex-wrap gap-2'>
              {tech.map((item, idx) => (
                <span
                  key={idx}
                  className='text-xs font-mono px-2.5 py-1 rounded-md bg-[#F3EFE6] text-[#1A2920] border border-[#E4DFD3] hover:bg-[#EBE7DC] hover:border-[#2D5A43]/30 transition-colors'
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </motion.article>
      </BotanicalWrapper>
    </motion.div>
  );
};

export default ExperienceCard;
