import React from 'react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-12 md:py-20 bg-transparent text-textLight">
      <div className="container mx-auto px-4 md:px-8 max-w-[1600px]">
        <div className="flex flex-col items-center text-center">
          
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-accent italic font-heading uppercase mb-6 md:mb-8 tracking-tighter transform -skew-x-6">
            EXPERIENCE
          </h2>

          <p className="text-gray-300 text-base md:text-xl mb-10 md:mb-12 max-w-2xl leading-relaxed font-light">
            I’m truly grateful for the amazing colleagues and mentors who have guided me, taught me valuable lessons, and shaped my journey.
          </p>

          <div className="space-y-6 md:space-y-8 w-full flex flex-col items-center">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="group flex flex-col items-center">
                <h3 className="text-lg md:text-2xl font-bold text-accent mb-1 group-hover:text-white transition-colors duration-300 font-heading">
                  {exp.role}
                </h3>
                <p className="text-white text-sm md:text-lg font-montserrat">
                  <span className="opacity-80">{exp.period},</span> <span className="font-semibold">{exp.company}</span>
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;