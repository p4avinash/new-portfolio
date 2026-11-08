/* eslint-disable react/prop-types */
import { motion } from "framer-motion"
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"
import BotanicalWrapper from "./botanical/BotanicalWrapper"
import { ZenLeaf } from "./botanical/ZenflowBotanical"

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
}

const BLOSSOM_PALETTES = ['rose', 'lavender', 'coral', 'golden', 'jasmine']

const ProjectsCard = ({ url, img, github, title, subtitle, text, tags, highlights, featured, index = 0 }) => {
  const flowerColor = BLOSSOM_PALETTES[index % BLOSSOM_PALETTES.length]

  return (
    <motion.article
      variants={itemVariants}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className='h-full flex flex-col'
    >
      <BotanicalWrapper variant='corner-bloom' blossomColor={flowerColor} wrapBorder={false} className='h-full flex flex-col'>
        <div className='bg-white rounded-2xl border border-[#E4DFD3] overflow-hidden flex flex-col justify-between group duration-300 shadow-card hover:shadow-card-hover hover:border-[#2D5A43]/40 h-full'>
          <div className='flex-1 flex flex-col'>
            {/* Thumbnail Image Container with subtle parallax hover */}
            <div className='relative overflow-hidden aspect-video bg-[#F3EFE6] border-b border-[#E4DFD3] shrink-0'>
              <img
                src={img}
                alt={title}
                loading='lazy'
                className='w-full h-full object-cover object-top group-hover:scale-104 transition-transform duration-500 ease-out'
              />

              {featured && (
                <span className='absolute top-3 left-3 bg-[#2D5A43] text-white font-medium text-xs px-3 py-1 rounded-full shadow-subtle flex items-center gap-1.5 backdrop-blur-sm'>
                  <svg viewBox='-6 -6 12 12' width='10' height='10' className='overflow-visible'>
                    <ZenLeaf cx={0} cy={0} scale={0.4} rotate={-30} />
                  </svg>
                  <span>Featured Work</span>
                </span>
              )}
            </div>

            {/* Card Body */}
            <div className='p-6 sm:p-7 space-y-3.5 flex-1 flex flex-col justify-between'>
              <div className='space-y-3.5'>
                <div>
                  <h3 className='text-xl font-bold text-[#1A2920] group-hover:text-[#2D5A43] transition-colors duration-150 tracking-tight'>
                    {title}
                  </h3>
                  {subtitle && (
                    <p className='text-xs font-mono text-[#455A4E] font-semibold mt-1'>
                      {subtitle}
                    </p>
                  )}
                </div>

                <p className='text-[#455A4E] text-sm leading-relaxed'>
                  {text}
                </p>

                {/* Highlights List with Leaf Accents */}
                {highlights && highlights.length > 0 && (
                  <ul className='space-y-1.5 pt-2 text-xs text-[#455A4E] border-t border-[#EFECE3]'>
                    {highlights.map((h, i) => (
                      <li key={i} className='flex items-start gap-2'>
                        <span className='text-[#2D5A43] font-bold'>▹</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Technology Badges */}
              {tags && tags.length > 0 && (
                <div className='flex flex-wrap gap-1.5 pt-3'>
                  {tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className='text-xs font-mono px-2.5 py-0.5 rounded-md bg-[#F3EFE6] text-[#455A4E] border border-[#E4DFD3] hover:border-[#2D5A43]/30 transition-colors'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons Footer */}
          <div className='p-6 sm:p-7 pt-0 border-t border-[#EFECE3] mt-4 flex items-center justify-between gap-3'>
            <motion.a
              href={url}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`View live demo of ${title}`}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className='flex-1 inline-flex items-center justify-center gap-2 bg-[#2D5A43] hover:bg-[#1F4231] text-white font-medium px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-all duration-150 shadow-subtle focus-ring group/btn'
            >
              <span>Live Demo</span>
              <FaExternalLinkAlt className='h-3 w-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-150' />
            </motion.a>

            <motion.a
              href={github}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`View source code of ${title} on GitHub`}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className='flex-1 inline-flex items-center justify-center gap-2 bg-[#F3EFE6] hover:bg-[#EBE7DC] text-[#1A2920] font-medium px-4 py-2.5 rounded-xl border border-[#E4DFD3] text-xs sm:text-sm transition-all duration-150 focus-ring'
            >
              <FaGithub className='h-4 w-4 text-[#455A4E]' />
              <span>Source Code</span>
            </motion.a>
          </div>
        </div>
      </BotanicalWrapper>
    </motion.article>
  )
}

export default ProjectsCard
