import { useRef, useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { heroContent, socialLinks } from '../data/portfolioData';
import heroVideo from '../assets/chandana.mp4';

const Hero = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  // Autoplay with sound is blocked by browsers, so start muted and let the
  // visitor unmute with the sound toggle.
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50 && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const toggleVideo = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden bg-black md:h-screen">
      {/* Full-bleed video — anchored left so the subject stays on the left, text lives on the right */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        poster="/Hero_Image.png"
        className="relative z-0 h-[40svh] min-h-[240px] max-h-[400px] w-full object-cover object-left md:absolute md:inset-0 md:h-full md:max-h-none"
      >
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Right-side darken: light over the video subject on the left,
          strong over the text zone on the right so copy always has contrast */}
      <div className="absolute inset-0 z-10 hidden bg-gradient-to-r from-black/10 via-black/10 via-40% to-black/75 md:block" />
      {/* Bottom blend into the rest of the page */}
      <div className="absolute inset-x-0 bottom-0 z-10 hidden h-40 bg-gradient-to-t from-black to-transparent md:block" />
      {/* Top blend for the nav bar */}
      <div className="absolute inset-x-0 top-0 h-28 z-10 bg-gradient-to-b from-black/50 to-transparent" />

      {/* Ambient gold glow, purely atmospheric */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-600/10 rounded-full blur-[180px] pointer-events-none z-10" />

      {/* Left Floating Social Bar for Large Screens */}
      <div className="hidden lg:flex flex-col gap-6 fixed left-6 top-1/2 -translate-y-1/2 z-50">
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/50 hover:text-yellow-400 transition-all duration-300 transform hover:scale-125"
          aria-label="GitHub"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
          </svg>
        </a>
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/50 hover:text-yellow-400 transition-all duration-300 transform hover:scale-125"
          aria-label="LinkedIn"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        </a>
        <div className="w-px h-16 bg-gradient-to-b from-yellow-400/50 to-transparent mx-auto" />
      </div>

      {/* Content — pinned to the right-hand side on desktop, stacked + centered on mobile */}
      <div className="relative z-20 flex items-center justify-center px-6 py-8 md:absolute md:inset-0 md:justify-end md:px-12 md:py-0 lg:pr-20">
        <div className="w-full max-w-xs md:max-w-sm flex flex-col items-center text-center rounded-2xl bg-black/35 backdrop-blur-sm p-5 sm:bg-transparent sm:backdrop-blur-none sm:p-0">
          {/* Mobile socials */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="mb-4 flex items-center justify-center gap-4 lg:hidden"
          >
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-yellow-400 transition-all" aria-label="GitHub">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-yellow-400 transition-all" aria-label="LinkedIn">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </a>
          </div>

          {/* Gold accent badge */}
          <div
            data-aos="fade-up"
            data-aos-delay="50"
            className="inline-flex items-center gap-1.5 border border-yellow-400/30 rounded-full px-3 py-1 mb-4 bg-yellow-400/5 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
            <span className="text-yellow-400 text-[10px] font-bold tracking-[0.15em] uppercase">Available for opportunities</span>
          </div>

          {/* Main Heading — smaller and narrower now that it lives in a tighter, dedicated zone */}
          <h1
            data-aos="fade-up"
            className="text-white text-xl md:text-2xl lg:text-3xl font-bold mb-3 tracking-tight leading-[1.2] text-center"
          >
            {heroContent.greeting}<br />
            {heroContent.tagline}<br />
            I&apos;m{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600">
              {heroContent.titleHighlight}
            </span>
          </h1>

          {/* Subheading */}
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-white/70 text-[11px] md:text-xs font-medium mb-6 leading-relaxed text-center"
          >
            {heroContent.subtitle}
          </p>

          {/* Buttons */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="flex flex-col items-center gap-2.5 w-full"
          >
            <a
              href={heroContent.ctaPrimary.href}
              className="w-full text-center px-5 py-2.5 text-xs md:text-sm rounded-full bg-yellow-400 text-black font-bold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-[1.03] shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            >
              {heroContent.ctaPrimary.text}
            </a>

            <div className="flex items-center gap-2.5 w-full">
              <a
                href={heroContent.ctaSecondary.href}
                className="flex-1 text-center px-4 py-2 text-[11px] md:text-xs rounded-full bg-black/30 border border-yellow-400/40 text-white font-semibold hover:border-yellow-400 hover:bg-black/60 transition-all duration-300 backdrop-blur-md"
              >
                {heroContent.ctaSecondary.text}
              </a>

              <a
                href={heroContent.ctaResume.href}
                download
                aria-label={heroContent.ctaResume.text}
                title={heroContent.ctaResume.text}
                className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-transparent border border-white/30 text-white hover:bg-white/10 transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Video controls — play/pause + sound toggle */}
          <div
            data-aos="fade-up"
            data-aos-delay="550"
            className="mt-5 flex items-center justify-center gap-4"
          >
            <button
              onClick={toggleVideo}
              className="group flex items-center justify-center gap-2 text-yellow-400/70 transition-colors hover:text-yellow-400"
            >
              <span className="w-8 h-8 rounded-full border border-yellow-400/30 flex items-center justify-center group-hover:border-yellow-400 group-hover:bg-yellow-400/10 transition-all">
                {!isPlaying ? (
                  <svg className="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                ) : (
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                )}
              </span>
              <span className="text-[10px] font-bold tracking-widest uppercase">
                {!isPlaying ? "Play Reel" : "Pause"}
              </span>
            </button>

            <span className="h-4 w-px bg-white/15" aria-hidden="true" />

            <button
              onClick={toggleSound}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              title={isMuted ? "Unmute video" : "Mute video"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-yellow-400/30 text-yellow-400/70 transition-all hover:border-yellow-400 hover:bg-yellow-400/10 hover:text-yellow-400"
            >
              {isMuted ? (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        data-aos="fade-up"
        data-aos-delay="800"
        className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
      >
        <div className="animate-bounce flex flex-col items-center gap-1">
          <span className="text-yellow-400/40 text-[9px] tracking-[0.3em] uppercase font-bold">Scroll</span>
          <svg
            className="w-5 h-5 text-yellow-400/60"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;