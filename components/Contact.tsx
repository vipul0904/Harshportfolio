import React from 'react';
import profileImg from '../src/assets/profile.jpg';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-12 md:py-20 bg-transparent relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-8 max-w-[1600px] relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20">

          {/* Left Side: Text Info */}
          <div className="w-full md:w-1/2 text-left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-accent italic font-heading uppercase mb-8 md:mb-12 tracking-tighter leading-none transform -skew-x-6">
              CONTACT<br />ME
            </h2>

            <div className="space-y-6 md:space-y-8">
              <div>
                <h3 className="text-white font-bold text-xl md:text-3xl mb-2 font-heading">Email:</h3>
                <a href="mailto:harshwardhansingh619@gmail.com" className="text-gray-300 text-lg md:text-2xl hover:text-accent transition-colors font-sans block break-all">
                  harshwardhansingh619@gmail.com
                </a>
              </div>

              <div>
                <h3 className="text-white font-bold text-xl md:text-3xl mb-2 font-heading">Social Media:</h3>
                <a href="https://www.instagram.com/harshwardhan__7237" target="_blank" rel="noopener noreferrer" className="text-gray-300 text-lg md:text-2xl hover:text-accent transition-colors font-sans block">
                  harshwardhan__7237
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Image Composition */}
          <div className="w-full md:w-1/2 relative flex justify-center items-center mt-8 md:mt-0">
            {/* Camera Icon Background - Resized Smaller */}
            <div className="absolute text-black/40 text-[140px] md:text-[250px] lg:text-[320px] transform -rotate-12 z-0">
              <i className="fa-solid fa-video"></i>
            </div>

            {/* Profile Image Circle - Resized Smaller */}
            <div className="relative z-10 w-40 h-40 md:w-60 md:h-60 lg:w-72 lg:h-72 bg-gray-200 rounded-full border-4 border-white overflow-hidden shadow-2xl">
              {/* Changed src to local file, with fallback to original URL */}
              <img
                src={profileImg}
                alt="Harshwardhan Singh Rao"
                className="w-full h-full object-cover object-[50%_45%]"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;