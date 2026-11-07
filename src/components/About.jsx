import { motion } from "framer-motion"
import aboutSvg from "../assets/about.svg"
import SectionTitle from "./SectionTitle"
import { education, certifications } from "../data"
import { FaGraduationCap, FaAward, FaCheckCircle } from "react-icons/fa"
import BotanicalWrapper from "./botanical/BotanicalWrapper"

const About = () => {
  return (
    <section className='bg-[#F4F1E8]/70 py-20 text-[#1A2920] border-b border-[#E4DFD3] overflow-hidden relative' id='about'>
      <div className='align-element relative z-10'>
        <SectionTitle text='About & Background' subtitle='Senior Engineering Narrative' color='rose' />
        
        <div className='grid lg:grid-cols-12 items-center gap-12 mt-8'>
          {/* Left Column: Illustration & Quick Stats */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className='lg:col-span-5 flex flex-col items-center justify-center space-y-6'
          >
            <BotanicalWrapper variant='card-embrace' blossomColor='rose' className='w-full max-w-sm'>
              <div className='relative w-full p-5 bg-white border border-[#E4DFD3] rounded-2xl shadow-card hover:border-[#2D5A43]/30 transition-colors duration-200'>
                <img src={aboutSvg} alt='About Avinash' className='w-full h-64 object-contain py-1' />
              </div>
            </BotanicalWrapper>

            {/* Quick Certifications Badges */}
            <div className='w-full max-w-sm space-y-3'>
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.08 }}
                  whileHover={{ y: -2 }}
                  className='bg-white border border-[#E4DFD3] px-4 py-3 rounded-xl flex items-center gap-3 shadow-subtle hover:border-[#2D5A43]/40 transition-colors'
                >
                  <div className='w-9 h-9 rounded-lg bg-[#2D5A43]/10 border border-[#2D5A43]/20 flex items-center justify-center text-[#2D5A43] shrink-0 shadow-subtle'>
                    <FaAward className='h-4 w-4' />
                  </div>
                  <div>
                    <h4 className='text-sm font-semibold text-[#1A2920]'>{cert.title}</h4>
                    <p className='text-xs text-[#455A4E]'>{cert.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Narrative & Education Card */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className='lg:col-span-7 space-y-6'
          >
            <BotanicalWrapper variant='card-embrace' blossomColor='lavender'>
              <div className='bg-white p-6 sm:p-8 rounded-2xl space-y-4 shadow-card border border-[#E4DFD3]'>
                <h3 className='text-2xl font-bold text-[#1A2920] tracking-tight'>
                  Engineering scalable web products & AI systems with precision
                </h3>
                
                <p className='text-[#455A4E] leading-relaxed text-sm sm:text-base'>
                  Frontend-leaning Full Stack Engineer with 5+ years of experience building and scaling production web applications end-to-end — from state management and RBAC authentication to GraphQL/REST API integration, CI/CD pipelines, and reusable UI systems.
                </p>

                <p className='text-[#455A4E] leading-relaxed text-sm sm:text-base'>
                  At <span className='text-[#2D5A43] font-semibold'>Delightree</span>, I built 3 flagship franchise management modules — Compliance, Audit, and Training Paths — streamlining document workflows, employee training, performance tracking, and 3rd-party integrations that slashed customer onboarding time by <span className='text-[#2D5A43] font-semibold'>60–70%</span>.
                </p>

                <p className='text-[#455A4E] leading-relaxed text-sm sm:text-base'>
                  Beyond core frontend engineering, I build production <span className='text-[#2D5A43] font-semibold'>Retrieval-Augmented Generation (RAG)</span> applications powered by Pinecone vector databases, Groq LLMs, and semantic search workflows.
                </p>

                <div className='pt-2 grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#1A2920] font-medium'>
                  <div className='flex items-center gap-2'>
                    <FaCheckCircle className='text-[#2D5A43] shrink-0' />
                    <span>5+ Years Industry Experience</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <FaCheckCircle className='text-[#2D5A43] shrink-0' />
                    <span>React, TypeScript & Next.js</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <FaCheckCircle className='text-[#2D5A43] shrink-0' />
                    <span>AI & RAG Applications</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <FaCheckCircle className='text-[#2D5A43] shrink-0' />
                    <span>Compliance, Audit & Training</span>
                  </div>
                </div>
              </div>
            </BotanicalWrapper>

            {/* Education Card */}
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className='bg-white p-6 rounded-2xl flex items-start gap-4 shadow-card border border-[#E4DFD3] hover:border-[#2D5A43]/30 transition-all'
            >
              <div className='w-12 h-12 rounded-xl bg-[#2D5A43]/10 border border-[#2D5A43]/20 flex items-center justify-center text-[#2D5A43] shrink-0 mt-0.5 shadow-subtle'>
                <FaGraduationCap className='h-6 w-6' />
              </div>
              <div className='space-y-1'>
                <span className='text-xs font-mono text-[#2D5A43] uppercase tracking-wider font-semibold'>
                  Education
                </span>
                <h4 className='text-lg font-bold text-[#1A2920]'>
                  {education.degree}
                </h4>
                <p className='text-sm text-[#455A4E]'>
                  {education.institution} · {education.location}
                </p>
                <p className='text-xs text-[#7A9184] font-mono pt-1'>
                  {education.graduation}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
