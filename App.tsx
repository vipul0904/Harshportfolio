import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Work from './components/Work';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-black text-textLight font-sans selection:bg-accent selection:text-primary min-h-screen relative">
      {/* Global Background Elements (Fixed) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Top Left Green Glow */}
        <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-green-500/10 rounded-full blur-[120px] opacity-60"></div>
        {/* Bottom Right Purple Glow */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-purple-900/20 rounded-full blur-[120px] opacity-60"></div>
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Work />
        <Projects />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

export default App;