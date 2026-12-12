import { useRef, useState } from 'react';
import { memoryGallery } from '../data/portfolioData';

// Individual polaroid card
const PolaroidCard = ({ item, index }) => {
  const rotations = [-8, 5, -4, 9, -6, 7, -3, 6];
  const rot = rotations[index % rotations.length];
  const [hovered, setHovered] = useState(false);
  const swayDelays = ['0s', '0.3s', '0.6s', '0.9s', '1.2s', '1.5s', '1.8s', '2.1s'];

  return (
    <div
      className="flex-shrink-0 cursor-pointer select-none relative"
      style={{
        animationDelay: swayDelays[index % swayDelays.length],
      }}
    >
      {/* Hanging string from rope */}
      <div
        className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full w-px"
        style={{
          height: '40px',
          background: 'linear-gradient(to bottom, rgba(212,175,55,0.6), rgba(212,175,55,0.2))',
        }}
      />
      {/* Clothespin */}
      <div
        className="absolute -top-5 left-1/2 transform -translate-x-1/2"
        style={{ color: '#d4af37', fontSize: '18px', zIndex: 5 }}
      >
        📎
      </div>

      {/* Polaroid card itself */}
      <div
        className="group relative"
        style={{
          transform: `rotate(${hovered ? 0 : rot}deg) translateY(${hovered ? -8 : 0}px)`,
          transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
          filter: hovered ? 'none' : 'grayscale(20%)',
          zIndex: hovered ? 50 : 'auto',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Polaroid frame */}
        <div
          className="shadow-2xl"
          style={{
            background: '#f8f4e8',
            padding: '10px 10px 36px 10px',
            borderRadius: '4px',
            width: '180px',
            boxShadow: hovered
              ? '0 25px 50px rgba(0,0,0,0.8), 0 0 40px rgba(212,175,55,0.15)'
              : '0 10px 30px rgba(0,0,0,0.7)',
            border: '1px solid rgba(212,175,55,0.15)',
          }}
        >
          {/* Photo area */}
          <div
            className="w-full overflow-hidden"
            style={{
              height: '155px',
              background: 'linear-gradient(135deg, #1a1200, #0d0900)',
              borderRadius: '2px',
            }}
          >
            <img
              src={item.photo}
              alt={item.caption}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={e => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = `
                  <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
                    <span style="font-size:2rem;">${item.icon || '📸'}</span>
                    <span style="color:rgba(212,175,55,0.6);font-size:10px;font-weight:bold;text-align:center;padding:0 8px;">${item.eventType}</span>
                  </div>
                `;
              }}
            />
          </div>
          {/* Caption area */}
          <div className="mt-2 px-1">
            <p className="text-center text-xs font-bold text-gray-700 truncate" style={{ fontFamily: "'Caveat', cursive, sans-serif", fontSize: '12px' }}>
              {item.caption}
            </p>
            <p className="text-center text-gray-400 mt-0.5" style={{ fontSize: '9px', letterSpacing: '0.05em' }}>{item.date}</p>
          </div>
        </div>

        {/* Gold category pill shown on hover */}
        <div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap transition-all duration-300"
          style={{
            background: '#d4af37',
            color: '#000',
            opacity: hovered ? 1 : 0,
            transform: `translateX(-50%) translateY(${hovered ? 0 : 6}px)`,
          }}
        >
          {item.eventType}
        </div>
      </div>
    </div>
  );
};

const MemoryGallery = () => {
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Horizontal drag-scroll
  const onMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - trackRef.current.offsetLeft);
    setScrollLeft(trackRef.current.scrollLeft);
  };
  const onMouseUp = () => setIsDragging(false);
  const onMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    trackRef.current.scrollLeft = scrollLeft - walk;
  };

  // Touch drag
  const onTouchStart = (e) => {
    setStartX(e.touches[0].pageX - trackRef.current.offsetLeft);
    setScrollLeft(trackRef.current.scrollLeft);
  };
  const onTouchMove = (e) => {
    const x = e.touches[0].pageX - trackRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    trackRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section id="gallery" className="pt-12 pb-12 relative overflow-hidden font-sans" style={{ background: '#080808' }}>
      {/* Atmospheric background */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 60%, rgba(212,175,55,0.04) 0%, transparent 70%)' }} />

      {/* Ceiling / Rope area */}
      <div className="relative z-20 w-full" style={{ height: '60px' }}>
        {/* Top ceiling bar */}
        <div
          className="absolute top-0 left-0 right-0 h-3 rounded-b-lg"
          style={{ background: 'linear-gradient(90deg, #111, #1a1400, #111)', borderBottom: '1px solid rgba(212,175,55,0.2)' }}
        />
        {/* The clothesline rope */}
        <div
          className="absolute"
          style={{
            top: '10px',
            left: '5%',
            right: '5%',
            height: '3px',
            background: 'linear-gradient(90deg, rgba(212,175,55,0.2), #d4af37 10%, #a07c00 50%, #d4af37 90%, rgba(212,175,55,0.2))',
            borderRadius: '2px',
            boxShadow: '0 2px 12px rgba(212,175,55,0.2)',
          }}
        />
        {/* Rope shadow on wall */}
        <div
          className="absolute"
          style={{ top: '12px', left: '5%', right: '5%', height: '6px', background: 'rgba(0,0,0,0.4)', borderRadius: '50%', filter: 'blur(4px)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section header */}
        <div data-aos="fade-up" className="text-center mb-8">
          <div className="inline-block rounded-full px-5 py-1.5 text-sm font-bold mb-6"
            style={{ border: '1px solid rgba(212,175,55,0.25)', color: '#d4af37', background: 'rgba(212,175,55,0.05)' }}>
            Memory Gallery
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Where I've <span style={{ color: '#d4af37' }}>Been</span>
          </h2>
          <p className="text-white/40 text-sm md:text-base max-w-lg mx-auto">
            Tech events, meetups, workshops — every memory polaroid-pinned in time.
            <br className="hidden md:block" /><span className="text-yellow-400/30 text-xs">← Drag to explore →</span>
          </p>
        </div>
      </div>

      {/* Polaroid Scrollable Track */}
      <div
        ref={trackRef}
        className="w-full overflow-x-auto select-none"
        style={{
          cursor: isDragging ? 'grabbing' : 'grab',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          paddingTop: '50px',
          paddingBottom: '50px',
        }}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onMouseMove={onMouseMove}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
      >
        <div
          className="flex items-end gap-8 md:gap-12"
          style={{
            padding: '0 10% 20px 10%',
            width: 'max-content',
          }}
        >
          {memoryGallery.map((item, index) => (
            <PolaroidCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>

      {/* Wall shadow at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }} />
    </section>
  );
};

export default MemoryGallery;
