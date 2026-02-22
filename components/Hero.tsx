import React from 'react';
import profileImg from '../src/assets/profile.jpg';

const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen bg-transparent flex items-center justify-center relative overflow-hidden pt-20 md:pt-0">

      <div className="container mx-auto px-4 md:px-8 max-w-[1600px] flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20 relative z-10 h-full">

        {/* Left Side: Text Content */}
        <div className="w-full md:flex-1 text-left z-20 mt-12 md:mt-0 relative">

          <h1 className="font-heading font-black text-5xl md:text-7xl lg:text-8xl leading-[0.9] text-white uppercase mb-6 animate-fade-in-up opacity-0 drop-shadow-lg" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            Professional <br />
            <span className="text-white">Video Editor</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl font-light mb-8 max-w-lg mr-auto animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            Making Your Videos Look More Cool.
          </p>

          {/* About Me Section in Hero */}
          <div className="animate-fade-in-up opacity-0 mb-8" style={{ animationDelay: '0.25s', animationFillMode: 'forwards' }}>
            <h4 className="text-accent text-xs font-bold uppercase tracking-widest mb-2">
              About Me
            </h4>
            <p className="text-gray-500 text-xs md:text-sm font-normal max-w-lg mr-auto leading-relaxed">
              I'm Harshwardhan Singh Rao, a video editor skilled in DaVinci Resolve, Premiere Pro, and After Effects. I primarily create content for my YouTube channel and edit projects for Frame-X, the filmmaking society of IIT Jodhpur, where I currently serve as Joint-Secretary. My work focuses on storytelling, clean pacing, cinematic visuals, and smooth motion-based edits.
            </p>
          </div>

          <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            <button
              onClick={() => scrollTo('contact')}
              className="group relative px-10 py-4 bg-[#b026ff] text-white font-bold uppercase tracking-wider overflow-hidden rounded-sm transition-transform hover:scale-105 shadow-[0_0_20px_rgba(176,38,255,0.4)]"
            >
              <span className="relative z-10">Lets Talk</span>
              {/* Button Hover Shine */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
            </button>
          </div>
        </div>

        {/* Right Side: Circular Image */}
        <div className="w-full md:flex-1 relative h-[50vh] md:h-screen flex items-center justify-center">

          {/* Glow behind the circle - Adjusted for smaller size */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150px] h-[150px] md:w-[200px] md:h-[200px] bg-blue-500/20 rounded-full blur-[60px] -z-10"></div>

          {/* Circular Image Container - Reduced Size */}
          <div className="relative w-[150px] h-[150px] md:w-[220px] md:h-[220px] rounded-full p-1 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_60px_rgba(6,182,212,0.5)] animate-fade-in-up flex items-center justify-center" style={{ animationDelay: '0.5s' }}>

            <div className="w-full h-full rounded-full overflow-hidden bg-gray-900 border-4 border-black relative">
              <img
                src={profileImg}
                alt="Harshwardhan Singh Rao"
                className="w-full h-full object-cover object-[50%_45%] transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Floating Icons Repositioned for smaller circle */}

          {/* DaVinci Resolve - Floating Top Right */}
          <div className="absolute top-[25%] right-[15%] md:top-[30%] md:right-[25%] w-12 h-12 md:w-16 md:h-16 bg-[#1a1a1d] border-2 border-indigo-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)] animate-bounce-slow z-20 -rotate-12 backdrop-blur-md p-2">
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/4d/DaVinci_Resolve_Studio.png" alt="DaVinci" className="w-full h-full object-contain drop-shadow-md" />
          </div>

          {/* After Effects (Ae) - Floating Bottom Left */}
          <div className="absolute bottom-[25%] left-[15%] md:bottom-[30%] md:left-[25%] w-12 h-12 md:w-16 md:h-16 bg-[#0f0c29] border-2 border-blue-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)] animate-bounce-slow z-20 rotate-12 backdrop-blur-md" style={{ animationDelay: '1.3s' }}>
            <span className="text-blue-400 font-bold text-xl md:text-2xl font-sans">Ae</span>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;