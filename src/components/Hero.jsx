/* eslint-disable react/prop-types */
import { motion } from "framer-motion"
import heroImg from "../assets/hero.svg"
import { FaGithubSquare, FaLinkedin, FaFilePdf, FaMedium, FaEnvelope, FaChevronRight } from "react-icons/fa"
import resume from "../resume/Avinash_Kumar_Resume_Final_2026.pdf"
import BotanicalWrapper from "./botanical/BotanicalWrapper"

const Tooltip = ({ label }) => (
  <span className='absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150 pointer-events-none bg-[#1A2920] text-white text-xs font-medium px-2.5 py-1 rounded-md shadow-card whitespace-nowrap z-30 tracking-normal'>
    {label}
    <span className='absolute top-full left-1/2 -translate-x-1/2 border-[4px] border-transparent border-t-[#1A2920]'></span>
  </span>
)

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
}

const Hero = () => {
  return (
    <section
      id='home'
      className='relative bg-[#FAF9F5] text-[#1A2920] pt-16 pb-20 sm:pt-20 sm:pb-28 overflow-hidden border-b border-[#E4DFD3]'
    >
      {/* Decorative Botanical Corner Vine (Top-Left) */}
      <div className='absolute top-0 left-0 pointer-events-none select-none z-10 opacity-70'>
        <svg width='180' height='180' viewBox='0 0 180 180' fill='none'>
          <path
            d='M 0 0 C 40 20, 80 60, 110 110 S 140 160, 170 170'
            stroke='#3A6B4F'
            strokeWidth='2'
            strokeLinecap='round'
          />
          <path
            d='M 30 18 C 38 10, 48 10, 52 18 C 45 25, 35 24, 30 18 Z'
            fill='#2D563E'
          />
          <path
            d='M 75 55 C 85 45, 96 46, 99 55 C 92 63, 81 62, 75 55 Z'
            fill='#4E8362'
          />
          <path
            d='M 115 115 C 122 104, 133 105, 137 114 C 130 122, 120 121, 115 115 Z'
            fill='#2D563E'
          />
          {/* Top corner wild rose */}
          <circle cx='110' cy='110' r='8' fill='#F7CCD0' stroke='#E8838B' strokeWidth='1' />
          <circle cx='110' cy='110' r='3' fill='#F3D17A' />
        </svg>
      </div>

      {/* Decorative Botanical Sprig (Top-Right) */}
      <div className='absolute top-4 right-4 pointer-events-none select-none z-10 opacity-60 hidden sm:block'>
        <svg width='140' height='140' viewBox='0 0 140 140' fill='none'>
          <path
            d='M 140 0 C 110 30, 80 50, 40 70'
            stroke='#3A6B4F'
            strokeWidth='1.8'
            strokeLinecap='round'
          />
          <circle cx='40' cy='70' r='7' fill='#D4C5E2' stroke='#9B88B4' strokeWidth='0.8' />
          <circle cx='40' cy='70' r='2.5' fill='#FBE89B' />
        </svg>
      </div>

      <div className='align-element relative z-20 grid lg:grid-cols-12 items-center gap-12'>
        <motion.article
          variants={containerVariants}
          initial='hidden'
          animate='visible'
          className='lg:col-span-7 space-y-6'
        >
          {/* Status Pill with Botanical Sprout */}
          <motion.div
            variants={itemVariants}
            className='inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#E4DFD3] text-xs sm:text-sm font-medium text-[#2D5A43] shadow-subtle'
          >
            <span className='w-2 h-2 rounded-full bg-[#E8838B] animate-pulse'></span>
            <span>Frontend Engineer | React · TypeScript · Next.js</span>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants} className='space-y-2.5'>
            <h1 className='text-4xl sm:text-6xl font-extrabold tracking-tight text-[#1A2920] leading-[1.12]'>
              Hi, I&apos;m{" "}
              <span className='text-[#2D5A43] font-serif italic relative inline-block'>
                Avinash Kumar
                {/* Tiny blossom resting on the name */}
                <svg
                  viewBox='0 0 16 16'
                  width='16'
                  height='16'
                  className='absolute -top-3 -right-3 text-[#E8838B]'
                >
                  <circle cx='8' cy='8' r='5' fill='#F7CCD0' stroke='#E8838B' strokeWidth='0.8' />
                  <circle cx='8' cy='8' r='2' fill='#F3D17A' />
                </svg>
              </span>
            </h1>
            <p className='text-xl sm:text-2xl font-semibold text-[#455A4E] tracking-tight'>
              Building scalable, production-grade web products.
            </p>
          </motion.div>

          {/* Bio Summary */}
          <motion.p variants={itemVariants} className='text-base sm:text-lg text-[#455A4E] max-w-2xl leading-relaxed'>
            Frontend-leaning Full Stack Engineer (MERN) with 5+ years of experience building and scaling production web applications using React.js, TypeScript, Next.js, Node.js, Express.js, and MongoDB. Proven track record owning business-critical modules end-to-end — from GraphQL/REST APIs and Redux state architectures to RBAC systems and CI/CD pipelines.
          </motion.p>

          {/* Action Buttons & Social Links */}
          <motion.div variants={itemVariants} className='pt-2 flex flex-wrap items-center gap-3'>
            <motion.a
              href='#experience'
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className='inline-flex items-center gap-2 bg-[#2D5A43] hover:bg-[#1F4231] text-white font-medium px-5 py-2.5 rounded-xl text-sm sm:text-base transition-all duration-150 shadow-subtle hover:shadow focus-ring'
            >
              <span>View Experience</span>
              <FaChevronRight className='h-3.5 w-3.5' />
            </motion.a>

            <motion.a
              href='#projects'
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className='inline-flex items-center gap-2 bg-white hover:bg-[#F3EFE6] text-[#1A2920] border border-[#E4DFD3] font-medium px-5 py-2.5 rounded-xl text-sm sm:text-base transition-all duration-150 shadow-subtle focus-ring'
            >
              <span>View Selected Work</span>
            </motion.a>

            <motion.a
              href={resume}
              download='Avinash_Kumar_Resume.pdf'
              target='_blank'
              rel='noopener noreferrer'
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className='inline-flex items-center gap-2 bg-[#F3EFE6] hover:bg-[#EBE7DC] text-[#2D5A43] border border-[#E4DFD3] font-medium px-5 py-2.5 rounded-xl text-sm sm:text-base transition-all duration-150 focus-ring'
            >
              <FaFilePdf className='h-4 w-4' />
              <span>Download Resume</span>
            </motion.a>

            {/* Social Icons */}
            <div className='flex items-center gap-2 pl-2 border-l border-[#E4DFD3] ml-1'>
              <div className='relative group'>
                <motion.a
                  href='https://github.com/p4avinash'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='GitHub Profile'
                  whileHover={{ scale: 1.06, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className='p-2.5 rounded-xl bg-white hover:bg-[#F3EFE6] border border-[#E4DFD3] hover:border-[#2D5A43]/40 text-[#455A4E] hover:text-[#2D5A43] transition-all duration-150 block shadow-subtle focus-ring'
                >
                  <FaGithubSquare className='h-5 w-5' />
                </motion.a>
                <Tooltip label='GitHub' />
              </div>

              <div className='relative group'>
                <motion.a
                  href='https://www.linkedin.com/in/p4avinash/'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='LinkedIn Profile'
                  whileHover={{ scale: 1.06, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className='p-2.5 rounded-xl bg-white hover:bg-[#F3EFE6] border border-[#E4DFD3] hover:border-[#2D5A43]/40 text-[#455A4E] hover:text-[#2D5A43] transition-all duration-150 block shadow-subtle focus-ring'
                >
                  <FaLinkedin className='h-5 w-5' />
                </motion.a>
                <Tooltip label='LinkedIn' />
              </div>

              <div className='relative group'>
                <motion.a
                  href='https://medium.com/@p4avinash'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='Medium Articles'
                  whileHover={{ scale: 1.06, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className='p-2.5 rounded-xl bg-white hover:bg-[#F3EFE6] border border-[#E4DFD3] hover:border-[#2D5A43]/40 text-[#455A4E] hover:text-[#2D5A43] transition-all duration-150 block shadow-subtle focus-ring'
                >
                  <FaMedium className='h-5 w-5' />
                </motion.a>
                <Tooltip label='Medium' />
              </div>

              <div className='relative group'>
                <motion.a
                  href='mailto:p4avinashkumar@gmail.com'
                  aria-label='Email Avinash'
                  whileHover={{ scale: 1.06, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className='p-2.5 rounded-xl bg-white hover:bg-[#F3EFE6] border border-[#E4DFD3] hover:border-[#2D5A43]/40 text-[#455A4E] hover:text-[#2D5A43] transition-all duration-150 block shadow-subtle focus-ring'
                >
                  <FaEnvelope className='h-5 w-5' />
                </motion.a>
                <Tooltip label='Email Direct' />
              </div>
            </div>
          </motion.div>
        </motion.article>

        {/* Hero Visual Graphic Card with Living Botanical Wrapper */}
        <motion.article
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className='lg:col-span-5 flex justify-center relative'
        >
          <BotanicalWrapper
            variant='card-embrace'
            density='lush'
            blossomColor='rose'
            className='w-full max-w-md animate-float-gentle'
          >
            <div className='relative bg-white border border-[#E4DFD3] p-6 rounded-2xl shadow-card hover:border-[#2D5A43]/30 transition-all duration-200 space-y-4'>
              <div className='flex items-center justify-between border-b border-[#EFECE3] pb-3'>
                <div className='flex items-center gap-2'>
                  <div className='w-2.5 h-2.5 rounded-full bg-[#E8838B]'></div>
                  <div className='w-2.5 h-2.5 rounded-full bg-[#F3D17A]'></div>
                  <div className='w-2.5 h-2.5 rounded-full bg-[#3A6B4F]'></div>
                  <span className='ml-2 text-xs font-mono text-[#455A4E]'>Avinash.engineer.ts</span>
                </div>
              </div>

              <img
                src={heroImg}
                alt='Senior Frontend Engineer Graphic Illustration'
                className='w-full h-52 sm:h-56 object-contain py-1'
              />

              <div className='bg-[#F3EFE6] p-4 rounded-xl border border-[#E4DFD3] font-mono text-xs text-[#1A2920] space-y-1 shadow-none overflow-x-auto'>
                <p className='text-[#2D5A43] font-semibold'>interface <span className='text-[#1A2920]'>SeniorEngineer</span> &#123;</p>
                <p className='pl-4 text-[#455A4E]'>name: <span className='text-[#D9737D] font-medium'>&apos;Avinash Kumar&apos;</span>;</p>
                <p className='pl-4 text-[#455A4E]'>title: <span className='text-[#2D5A43] font-medium'>&apos;Frontend Engineer&apos;</span>;</p>
                <p className='pl-4 text-[#455A4E]'>experienceYears: <span className='text-[#2D5A43] font-semibold'>5</span>;</p>
                <p className='pl-4 text-[#455A4E]'>architecture: [<span className='text-[#D9737D]'>&apos;React&apos;</span>, <span className='text-[#D9737D]'>&apos;TypeScript&apos;</span>, <span className='text-[#D9737D]'>&apos;GraphQL&apos;</span>];</p>
                <p className='pl-4 text-[#455A4E]'>impact: <span className='text-[#2D5A43]'>&apos;Slashed Onboarding by 60-70%&apos;</span>;</p>
                <p className='text-[#2D5A43] font-semibold'>&#125;</p>
              </div>
            </div>
          </BotanicalWrapper>
        </motion.article>
      </div>
    </section>
  )
}

export default Hero
