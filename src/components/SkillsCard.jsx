/* eslint-disable react/prop-types */
import { motion } from 'framer-motion';
import BotanicalWrapper from './botanical/BotanicalWrapper';

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
};

const BLOSSOM_PALETTES = ['rose', 'lavender', 'coral', 'golden', 'jasmine'];

const SkillsCard = ({ icon, title, summary, skills, index = 0 }) => {
  const flowerColor = BLOSSOM_PALETTES[index % BLOSSOM_PALETTES.length];

  return (
    <motion.article
      variants={itemVariants}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className='h-full flex flex-col'
    >
      <BotanicalWrapper variant='subtle-ivy' blossomColor={flowerColor} className='h-full flex flex-col'>
        <div className='bg-white p-6 sm:p-7 rounded-2xl border border-[#E4DFD3] flex flex-col justify-between group duration-300 shadow-card hover:shadow-card-hover hover:border-[#2D5A43]/40 h-full'>
          <div className='space-y-3.5'>
            <div className='w-12 h-12 rounded-xl bg-[#2D5A43]/10 border border-[#2D5A43]/20 flex items-center justify-center text-[#2D5A43] group-hover:bg-[#2D5A43]/15 group-hover:scale-105 transition-all duration-300 shadow-subtle'>
              {icon}
            </div>
            <h3 className='text-lg sm:text-xl font-bold text-[#1A2920] tracking-tight group-hover:text-[#2D5A43] transition-colors duration-150'>
              {title}
            </h3>
            <p className='text-[#455A4E] text-xs sm:text-sm leading-relaxed'>
              {summary}
            </p>
          </div>

          {skills && skills.length > 0 && (
            <div className='mt-6 pt-4 border-t border-[#EFECE3] flex flex-wrap gap-1.5'>
              {skills.map((skill, idx) => (
                <span
                  key={idx}
                  className='text-xs font-mono px-2.5 py-1 rounded-md bg-[#F3EFE6] text-[#1A2920] border border-[#E4DFD3] hover:bg-[#EBE7DC] hover:border-[#2D5A43]/30 transition-all hover:scale-102 duration-150'
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </BotanicalWrapper>
    </motion.article>
  );
};

export default SkillsCard;
