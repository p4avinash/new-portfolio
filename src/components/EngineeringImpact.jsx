import { motion } from "framer-motion"
import SectionTitle from "./SectionTitle"
import { engineeringImpact } from "../data"
import BotanicalWrapper from "./botanical/BotanicalWrapper"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
}

const BLOSSOM_COLORS = ['rose', 'lavender', 'coral', 'golden']

const EngineeringImpact = () => {
  return (
    <section className='bg-[#F4F1E8]/70 py-16 sm:py-20 text-[#1A2920] border-b border-[#E4DFD3] overflow-hidden relative' id='impact'>
      <div className='align-element relative z-10'>
        <SectionTitle text='Engineering Impact' subtitle='Measurable Production Achievements' color='coral' />

        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: "-60px" }}
          className='mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6'
        >
          {engineeringImpact.map((item, index) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className='h-full flex flex-col'
            >
              <BotanicalWrapper
                variant='subtle-ivy'
                density='low'
                blossomColor={BLOSSOM_COLORS[index % BLOSSOM_COLORS.length]}
                className='h-full'
              >
                <div className='bg-white p-6 sm:p-7 rounded-2xl border border-[#E4DFD3] flex flex-col justify-between space-y-4 shadow-card hover:shadow-card-hover hover:border-[#2D5A43]/40 transition-all duration-300 h-full group'>
                  <div className='space-y-2'>
                    <div className='text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2D5A43] group-hover:text-[#1F4231] transition-colors flex items-center justify-between'>
                      <span>{item.value}</span>
                      <span className='relative flex items-center justify-center w-3 h-3 transition-transform duration-500 ease-out group-hover:scale-140'>
                        <span className='w-2.5 h-2.5 rounded-full bg-[#E8838B] opacity-80' />
                        <span className='absolute w-1 h-1 rounded-full bg-[#F3D17A]' />
                      </span>
                    </div>
                    <h3 className='text-base sm:text-lg font-semibold text-[#1A2920] tracking-tight leading-snug'>
                      {item.metric}
                    </h3>
                  </div>
                  <p className='text-xs sm:text-sm text-[#455A4E] leading-relaxed pt-3 border-t border-[#EFECE3]'>
                    {item.description}
                  </p>
                </div>
              </BotanicalWrapper>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default EngineeringImpact
