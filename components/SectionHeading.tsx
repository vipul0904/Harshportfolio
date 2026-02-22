import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  alignment?: 'center' | 'left';
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, alignment = 'center' }) => {
  return (
    <div className={`mb-12 ${alignment === 'center' ? 'text-center' : 'text-left'}`}>
      <h3 className="text-accent font-semibold tracking-wider uppercase text-sm mb-2 font-montserrat">{subtitle}</h3>
      <h2 className="text-3xl md:text-4xl font-bold text-white font-heading relative inline-block">
        {title}
        <span className={`absolute -bottom-2 ${alignment === 'center' ? 'left-1/2 -translate-x-1/2' : 'left-0'} w-1/3 h-1 bg-accent rounded-full`}></span>
      </h2>
    </div>
  );
};

export default SectionHeading;
