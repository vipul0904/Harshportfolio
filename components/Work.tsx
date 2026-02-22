import React from 'react';

const Work: React.FC = () => {
  return (
    <section id="work" className="py-12 md:py-20 bg-transparent text-textLight relative">
      <div className="container mx-auto px-4 md:px-8 max-w-[1600px]">
        
        <div className="mb-10 md:mb-16 text-center">
            <h2 className="text-4xl md:text-7xl font-black text-white font-heading uppercase tracking-tighter transform -skew-x-6">
              Selected <span className="text-accent">Work</span>
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            
            {/* Short Films */}
            <div className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 hover:border-accent/30 transition-colors group">
                <h3 className="text-xl md:text-2xl font-bold text-accent mb-4 md:mb-6 font-heading uppercase tracking-wider group-hover:text-white transition-colors">Short Films</h3>
                <ul className="space-y-4 md:space-y-6">
                    <li>
                        <h4 className="text-lg md:text-xl font-bold text-white leading-tight">Chewgood</h4>
                        <p className="text-gray-400 text-xs md:text-sm mt-1">India Film Project</p>
                    </li>
                    <li>
                        <h4 className="text-lg md:text-xl font-bold text-white leading-tight">Aks</h4>
                        <p className="text-gray-400 text-xs md:text-sm mt-1">Secured 7th rank at Inter IIT</p>
                    </li>
                </ul>
            </div>

            {/* College Productions */}
            <div className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 hover:border-accent/30 transition-colors group">
                <h3 className="text-xl md:text-2xl font-bold text-accent mb-4 md:mb-6 font-heading uppercase tracking-wider group-hover:text-white transition-colors">College Productions</h3>
                <ul className="space-y-4 md:space-y-6">
                    <li>
                        <h4 className="text-lg md:text-xl font-bold text-white leading-tight">Fresher’s introduction videos</h4>
                    </li>
                    <li>
                        <h4 className="text-lg md:text-xl font-bold text-white leading-tight">College fest reels & cinematic highlights</h4>
                    </li>
                </ul>
            </div>

            {/* Personal Projects */}
            <div className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 hover:border-accent/30 transition-colors group">
                <h3 className="text-xl md:text-2xl font-bold text-accent mb-4 md:mb-6 font-heading uppercase tracking-wider group-hover:text-white transition-colors">Personal Projects</h3>
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-4">
                    A collection of passion projects, experimental edits, and visual explorations.
                </p>
                <div className="flex items-center text-accent text-xs md:text-sm font-bold uppercase tracking-wider">
                    Coming Soon <span className="ml-2 w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                </div>
            </div>

        </div>

      </div>
    </section>
  );
};

export default Work;