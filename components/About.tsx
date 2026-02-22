import React from 'react';
import profileImg from '../src/assets/profile.jpg';

const About: React.FC = () => {
  return (
    <section id="about" className="py-12 md:py-24 bg-transparent flex items-center justify-center overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8 max-w-[1600px]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16 lg:gap-24">

          {/* Text Content Side (Left) */}
          <div className="w-full md:w-1/2 text-left space-y-8 md:space-y-10 animate-fade-in-up">
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-black text-accent tracking-tighter leading-[0.85] font-heading uppercase italic transform -skew-x-6">
              About<br />
              <span className="ml-2 md:ml-0">Me</span>
            </h2>

            <div className="space-y-6 md:space-y-8 text-base md:text-xl font-normal leading-relaxed text-gray-300 max-w-xl">
              <p>
                I’m Harshwardhan Singh Rao, a video editor skilled in DaVinci Resolve, Premiere Pro, and After Effects.
              </p>
              <p>
                I primarily create content for my YouTube channel and edit projects for Frame-X, the filmmaking society of IIT Jodhpur, where I currently serve as Joint-Secretary. My work focuses on storytelling, clean pacing, cinematic visuals, and smooth motion-based edits.
              </p>
            </div>

          </div>

          {/* Image Side (Right) - 400px Circle */}
          <div className="w-full md:w-1/2 flex flex-col items-center justify-center relative mt-8 md:mt-0">
            {/* Decorative background circle blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-gray-800/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>

            {/* Profile Image Container */}
            <div className="w-[200px] h-[200px] md:w-[300px] md:h-[300px] relative group">
              <div className="w-full h-full rounded-full overflow-hidden shadow-2xl border-4 border-gray-800/50 relative z-10">
                <img
                  src={profileImg}
                  alt="Harshwardhan Singh Rao"
                  className="w-full h-full object-cover object-[50%_45%] transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;