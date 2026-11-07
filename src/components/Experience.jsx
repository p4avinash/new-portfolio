import { experiences } from '../data';
import SectionTitle from './SectionTitle';
import ExperienceCard from './ExperienceCard';

const Experience = () => {
  return (
    <section className='py-20 bg-[#FAF9F5] text-[#1A2920] border-b border-[#E4DFD3] relative overflow-hidden' id='experience'>
      <div className='align-element relative z-10'>
        <SectionTitle text='work experience' subtitle='Professional Journey' color='rose' />
        <div className='max-w-4xl mx-auto mt-12'>
          {experiences.map((exp, index) => (
            <ExperienceCard
              key={exp.id}
              {...exp}
              isFirst={index === 0}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;