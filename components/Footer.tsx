import React from 'react';
import profileImg from '../src/assets/profile.jpg';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black/50 backdrop-blur-sm pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-8 max-w-[1600px]">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-accent mb-4">
                <img src={profileImg} alt="Harshwardhan Singh Rao" className="w-full h-full object-cover" />
              </div>
              <h2 className="text-2xl font-bold text-white font-heading mb-2">Harshwardhan Singh Rao</h2>
            </div>
            <p className="text-gray-400 text-sm">Building digital experiences that matter.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, '#home')}
              className="text-gray-400 hover:text-accent text-sm transition-colors"
            >
              Home
            </a>
            <a
              href="#experience"
              onClick={(e) => scrollToSection(e, '#experience')}
              className="text-gray-400 hover:text-accent text-sm transition-colors"
            >
              Experience
            </a>
            <a
              href="#work"
              onClick={(e) => scrollToSection(e, '#work')}
              className="text-gray-400 hover:text-accent text-sm transition-colors"
            >
              Work
            </a>
            <a
              href="#portfolio"
              onClick={(e) => scrollToSection(e, '#portfolio')}
              className="text-gray-400 hover:text-accent text-sm transition-colors"
            >
              Portfolio
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="text-gray-400 hover:text-accent text-sm transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm text-center md:text-left mb-4 md:mb-0">
            &copy; {currentYear} Harshwardhan Singh Rao. All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-all duration-300"
            aria-label="Back to Top"
          >
            <i className="fa-solid fa-arrow-up"></i>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;