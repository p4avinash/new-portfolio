import About from './components/About';
import BackToTop from './components/BackToTop';
import EngineeringImpact from './components/EngineeringImpact';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import FloatingPetals from './components/botanical/FloatingPetals';
import ClickBloomEffect from './components/botanical/ClickBloomEffect';

const App = () => {
  return (
    <div className='min-h-screen bg-[#FAF9F5] text-[#1A2920] font-sans relative overflow-x-hidden selection:bg-[#EFA6AF]/40 selection:text-[#1A2920]'>
      {/* Ambient Botanical Layers */}
      <FloatingPetals />
      <ClickBloomEffect />

      <Navbar />
      <main className='relative z-20'>
        <Hero />
        <EngineeringImpact />
        <Experience />
        <Projects />
        <Skills />
        <About />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default App;
