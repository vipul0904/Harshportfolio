import React from 'react';
import SectionHeading from './SectionHeading';
import { SKILLS } from '../constants';
import { Skill } from '../types';

const Skills: React.FC = () => {
  const softwareSkills = SKILLS.filter(s => s.category === 'software');
  const creativeSkills = SKILLS.filter(s => s.category === 'creative');

  const SkillItem: React.FC<{ skill: Skill }> = ({ skill }) => (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center text-accent">
            <i className={`${skill.icon} text-xl`}></i>
          </div>
          <span className="font-medium text-white">{skill.name}</span>
        </div>
        <span className="text-sm text-gray-400">{skill.level}%</span>
      </div>
      <div className="w-full bg-gray-800 h-1">
        <div 
          className="bg-accent h-1 transition-all duration-1000 ease-out" 
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-12 md:py-20 bg-primary">
      <div className="container mx-auto px-6">
        <SectionHeading title="My Skills" subtitle="Toolbox" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-24">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6 md:mb-8 border-l-4 border-accent pl-4 font-heading uppercase">
              Software Proficiency
            </h3>
            {softwareSkills.map((skill, index) => (
              <SkillItem key={index} skill={skill} />
            ))}
          </div>

          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6 md:mb-8 border-l-4 border-accent pl-4 font-heading uppercase">
               Creative Skills
            </h3>
            {creativeSkills.map((skill, index) => (
              <SkillItem key={index} skill={skill} />
            ))}
            
            {/* Additional Soft Skills Block */}
            <div className="mt-8 md:mt-12">
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Workflow & Soft Skills</h4>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {['Directing', 'Script Analysis', 'Client Communication', 'Project Management', 'File Organization'].map((skill) => (
                  <span key={skill} className="px-3 py-1 md:px-4 md:py-2 bg-secondary text-xs md:text-sm text-gray-300 border border-gray-700 hover:border-accent hover:text-accent transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;