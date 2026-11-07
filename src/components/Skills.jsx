import { motion } from 'framer-motion';
import { skillCategories } from '../data';
import SectionTitle from './SectionTitle';
import SkillsCard from './SkillsCard';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const Skills = () => {
  return (
    <section className='py-20 bg-[#FAF9F5] text-[#1A2920] border-b border-[#E4DFD3] relative overflow-hidden' id='skills'>
      <div className='align-element relative z-10'>
        <SectionTitle text='Technical Expertise & Capabilities' subtitle='Categorized Engineering Stack' color='golden' />
        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-60px' }}
          className='mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3'
        >
          {skillCategories.map((category, idx) => {
            return <SkillsCard key={category.id} {...category} index={idx} />;
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
