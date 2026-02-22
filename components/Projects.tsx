import React, { useState, useEffect } from 'react';
import { SHORT_FILMS, PARTNERS, LONG_FORM_VIDEOS } from '../constants';

const Projects: React.FC = () => {
  const [playingVideo, setPlayingVideo] = useState<{ id: string, start?: string } | null>(null);

  // Function to extract YouTube ID and Timestamp
  const getYouTubeDetails = (url: string) => {
    // Regex to handle standard youtube.com and youtu.be links, including those with query params like 'si'
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const id = (match && match[2].length === 11) ? match[2] : null;

    // Extract timestamp if present (e.g., t=128s)
    const timeMatch = url.match(/[?&]t=([^#&]*)/);
    const time = timeMatch ? timeMatch[1].replace('s', '') : undefined;

    return { id, time };
  };

  const handleProjectClick = (e: React.MouseEvent, link?: string) => {
    if (!link || link === '#') {
      e.preventDefault();
      return;
    }

    // Check if it's a YouTube link
    if (link.includes('youtube.com') || link.includes('youtu.be')) {
      e.preventDefault();
      const { id, time } = getYouTubeDetails(link);
      if (id) {
        setPlayingVideo({ id, start: time });
      } else {
        // Fallback if ID extraction fails, though target logic should handle it
        window.open(link, '_blank');
      }
    }
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPlayingVideo(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section id="portfolio" className="bg-transparent relative">

      {/* Video Modal Overlay - Z-Index increased to cover Navbar */}
      {playingVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-fade-in-up"
          style={{ animationDuration: '0.3s' }}
          onClick={() => setPlayingVideo(null)}
        >
          <div className="relative w-full max-w-6xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-white/10">
            <button
              className="absolute top-4 right-4 z-20 w-12 h-12 flex items-center justify-center bg-black/60 hover:bg-accent hover:text-primary text-white rounded-full transition-all duration-300 backdrop-blur-sm border border-white/10"
              onClick={(e) => { e.stopPropagation(); setPlayingVideo(null); }}
            >
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${playingVideo.id}?autoplay=1&rel=0&playsinline=1&modestbranding=1&origin=${window.location.origin}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>
      )}

      {/* Reels Section */}
      <div className="py-12 md:py-20 border-b border-white/10 bg-white/5">
        <div className="container mx-auto px-4 md:px-8 max-w-[1600px]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-6 md:gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-heading tracking-tighter leading-none mb-2">
                <span className="text-accent">Reels</span>
              </h2>
            </div>
            <div className="max-w-md text-gray-400">
              <p className="text-sm md:text-base">A creative challenge to craft short stories. Each film combines unique ideas, emotional depth, and entertainment.</p>
            </div>
          </div>

          <div className="relative group">
            {/* Slider Container */}
            <div
              id="reels-slider"
              className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {SHORT_FILMS.map((film, idx) => (
                <div key={idx} className="min-w-[85%] md:min-w-[calc(33.333%-16px)] snap-center">
                  <a
                    href={(film as any).link || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/card relative overflow-hidden rounded-xl aspect-[9/16] md:aspect-[3/4] cursor-pointer shadow-lg hover:shadow-accent/20 transition-all duration-300 block"
                    onClick={(e) => {
                      if (!(film as any).link) e.preventDefault();
                    }}
                  >
                    <img src={film.image} alt={film.title} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 group-hover/card:opacity-100 transition-opacity"></div>
                    {film.title && (
                      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center w-full px-2">
                        <h3 className="text-xl md:text-2xl font-bold text-white font-heading tracking-wider drop-shadow-md">{film.title}</h3>
                      </div>
                    )}
                    {/* Play Button Overlay */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all duration-300 group-hover/card:scale-110">
                      <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary pl-1 shadow-lg">
                        <i className="fa-solid fa-play text-xl"></i>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>

            {/* Navigation Buttons for Desktop */}
            <button
              className="absolute top-1/2 -left-4 -translate-y-1/2 z-10 w-10 h-10 bg-black/50 hover:bg-accent text-white hover:text-primary rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm hidden md:flex"
              onClick={() => {
                const slider = document.getElementById('reels-slider');
                if (slider) slider.scrollLeft -= slider.clientWidth / 3;
              }}
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <button
              className="absolute top-1/2 -right-4 -translate-y-1/2 z-10 w-10 h-10 bg-black/50 hover:bg-accent text-white hover:text-primary rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm hidden md:flex"
              onClick={() => {
                const slider = document.getElementById('reels-slider');
                if (slider) slider.scrollLeft += slider.clientWidth / 3;
              }}
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Long Form Videos Section (New) */}
      <div className="py-12 md:py-20 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-8 max-w-[1600px]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-6 md:gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-heading tracking-tighter leading-none mb-2">
                <span className="text-white">Long Form</span> <br />
                <span className="text-accent">Videos</span>
              </h2>
            </div>
            <div className="max-w-md text-gray-400 md:text-right">
              <p className="text-sm md:text-base">Deep dives, documentaries, and extended storytelling. These projects showcase the ability to maintain engagement over longer durations.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {LONG_FORM_VIDEOS.map((video, idx) => (
              <a
                key={idx}
                href={video.link && video.link !== '#' ? video.link : undefined}
                target={video.link && video.link !== '#' && !(video.link.includes('youtube') || video.link.includes('youtu.be')) ? "_blank" : "_self"}
                rel="noopener noreferrer"
                onClick={(e) => handleProjectClick(e, video.link)}
                className={`group block ${video.link && video.link !== '#' ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <div className="relative overflow-hidden rounded-xl aspect-video mb-4 shadow-xl">
                  <img
                    src={video.image}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1771&auto=format&fit=crop";
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>

                  {/* Duration Badge */}
                  <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded">
                    {video.duration}
                  </div>

                  {/* Play Icon - Only show if there is a link */}
                  {(video.link && video.link !== '#') && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                      <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary pl-1">
                        <i className="fa-solid fa-play text-lg"></i>
                      </div>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white font-heading mb-2 group-hover:text-accent transition-colors">{video.title}</h3>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed">{video.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Partnered With */}
      <div className="py-12 md:py-20 bg-transparent">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-[1600px]">
          <h2 className="text-2xl md:text-4xl font-black text-accent font-heading uppercase italic mb-10 md:mb-16 tracking-widest">
            Partnered With
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-20 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {PARTNERS.map((partner, idx) => (
              <div key={idx} className="text-xl md:text-3xl font-bold text-white font-montserrat uppercase tracking-wider hover:text-white transition-colors cursor-default">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default Projects;