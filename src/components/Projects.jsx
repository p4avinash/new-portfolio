import { motion } from 'framer-motion';
import ProjectsCard from './ProjectsCard';
import { projects } from '../data';
import SectionTitle from './SectionTitle';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const Projects = () => {
  return (
    <section className='py-20 bg-[#F4F1E8]/70 text-[#1A2920] border-b border-[#E4DFD3] relative overflow-hidden' id='projects'>
      <div className='align-element relative z-10'>
        <SectionTitle text='Selected Engineering Work' subtitle='Production Products & Web Architectures' color='lavender' />
        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-60px' }}
          className='mt-12 grid md:grid-cols-2 xl:grid-cols-3 gap-7'
        >
          {projects.map((project, idx) => {
            return <ProjectsCard key={project.id} {...project} index={idx} />;
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
