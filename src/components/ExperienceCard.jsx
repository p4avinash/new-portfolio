/* eslint-disable react/prop-types */
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import BotanicalWrapper from './botanical/BotanicalWrapper';
import { ZenSakura, ZenLeaf, ZenTendril } from './botanical/ZenflowBotanical';
import { ZEN_GREENS } from './botanical/zenflowTheme';

const ExperienceCard = ({ role, company, location, period, type, signals, highlights, tech, isFirst, isLast }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className='relative pl-10 sm:pl-14 pb-14 last:pb-6 group'
    >
      {/* Living Vine Vertical Timeline Connector - fully covers entire length including last experience */}
      <div
        className={`absolute left-3.5 top-5 ${
          isLast ? 'bottom-1' : '-bottom-5'
        } w-4 pointer-events-none select-none`}
      >
        <svg viewBox='0 0 16 200' className='w-4 h-full overflow-visible' preserveAspectRatio='none'>
          {/* Main vine stem */}
          <path
            d='M 8 0 C 4 50, 12 100, 8 150 C 4 180, 10 200, 8 200'
            fill='none'
            stroke={ZEN_GREENS.stemDark}
            strokeWidth='2.2'
            strokeLinecap='round'
            className='transition-colors duration-300 group-hover:stroke-[#1F4231]'
          />
          <path
            d='M 8 0 C 4 50, 12 100, 8 150 C 4 180, 10 200, 8 200'
            fill='none'
            stroke={ZEN_GREENS.stemLight}
            strokeWidth='0.8'
            strokeLinecap='round'
            className='transition-colors duration-300 group-hover:stroke-[#2D5A43]'
          />

          {/* Zenflow Sculpted leaves along the timeline vine */}
          <ZenLeaf cx={8} cy={45} rotate={35} scale={0.55} />
          <ZenLeaf cx={8} cy={115} rotate={-145} scale={0.55} />
          <ZenLeaf cx={8} cy={165} rotate={30} scale={0.5} />
          <ZenTendril cx={8} cy={80} rotate={-35} scale={0.65} />

          {/* Terminal botanical flourish at the bottom of the last experience */}
          {isLast && (
            <g>
              <path
                d='M 8 190 C 7 195, 3 198, 0 196 C -2 194, 0 190, 4 192'
                fill='none'
                stroke={ZEN_GREENS.stemDark}
                strokeWidth='1.6'
                strokeLinecap='round'
              />
              <ZenLeaf cx={6} cy={196} rotate={-15} scale={0.5} />
            </g>
          )}
        </svg>
      </div>

      {/* Milestone Blooming Flower Node (Zenflow Sakura/Rose Botanical Blossom) */}
      <div className='absolute left-2 top-2.5 z-20 pointer-events-none'>
        <div className='relative w-7 h-7 flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-[1.7] group-hover:rotate-12'>
          {/* Radar ping pulse: continuous for first card, and triggers on hover for ANY card */}
          <span
            className={`absolute -inset-1 rounded-full bg-[#E8838B]/35 ${
              isFirst
                ? 'animate-ping'
                : 'opacity-0 group-hover:opacity-100 group-hover:animate-ping'
            }`}
          />
          {/* Soft ambient glowing aura on hover */}
          <span
            className={`absolute -inset-1.5 rounded-full bg-[#E8838B]/25 transition-opacity duration-300 ${
              isFirst
                ? 'opacity-80 animate-pulse'
                : 'opacity-0 group-hover:opacity-100 group-hover:animate-pulse'
            }`}
          />

          {/* Zenflow Botanical Blossom */}
          <svg viewBox='-16 -16 32 32' width='28' height='28' className='overflow-visible'>
            <ZenSakura
              cx={0}
              cy={0}
              scale={0.7}
              color={isFirst ? 'rose' : 'jasmine'}
            />
          </svg>
        </div>
      </div>

      {/* Card Content Container - no hover vines border in work experience */}
      <BotanicalWrapper variant='none' wrapBorder={false}>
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
                  viewBox='-6 -4 16 12'
                  width='14'
                  height='14'
                  className='text-[#2D5A43] shrink-0 mt-1 transition-transform group-hover/item:scale-125 overflow-visible'
                >
                  <ZenLeaf cx={0} cy={0} scale={0.5} rotate={-35} />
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
