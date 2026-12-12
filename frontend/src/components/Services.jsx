import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { skillsContent } from '../data/portfolioData';

const TagCard = ({ number, title, text, className, aosDelay, aosType, pathLength, containerRef }) => {
  const ref = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, 'change', (latest) => {
    if (!ref.current || !containerRef.current) return;

    const cardRect = ref.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const triggerY = cardRect.top - containerRect.top + 50;
    const lineTipY = latest * containerRect.height;

    setIsActive(lineTipY >= triggerY);
  });

  return (
    <div
      ref={ref}
      data-aos={aosType || 'fade-up'}
      data-aos-delay={aosDelay}
      className={`relative z-10 flex w-full max-w-72 flex-col items-center rounded-[2rem] p-2 transition-all duration-700 hover:scale-[1.02] sm:w-80 sm:max-w-none ${className}`}
      style={{
        background: isActive ? 'linear-gradient(135deg, #1a1400, #0d0900)' : 'rgba(255,255,255,0.03)',
        border: isActive ? '1px solid rgba(212,175,55,0.5)' : '1px solid rgba(255,255,255,0.08)',
        boxShadow: isActive ? '0 20px 50px rgba(212,175,55,0.15)' : '0 15px 40px rgba(0,0,0,0.3)',
      }}
    >
      <div
        className="absolute top-4 z-10 flex h-5 w-5 items-center justify-center rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]"
        style={{ background: isActive ? 'rgba(212,175,55,0.3)' : 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}
      >
        <div className="h-2 w-2 rounded-full" style={{ background: isActive ? '#d4af37' : 'rgba(255,255,255,0.2)' }} />
      </div>

      <div
        className="mt-8 flex min-h-[260px] w-full flex-col rounded-[1.5rem] p-7 transition-colors duration-700 sm:p-8"
        style={{ background: isActive ? 'rgba(212,175,55,0.08)' : 'rgba(255,255,255,0.02)' }}
      >
        <span className="mb-2 font-serif text-xl font-bold italic transition-colors duration-700" style={{ color: isActive ? '#d4af37' : 'rgba(255,255,255,0.2)' }}>
          {number}
        </span>
        <h3 className="mb-3 text-2xl font-black tracking-tight transition-colors duration-700" style={{ color: isActive ? '#d4af37' : 'rgba(255,255,255,0.85)' }}>
          {title}
        </h3>
        <p className="text-sm font-medium leading-relaxed transition-colors duration-700" style={{ color: isActive ? 'rgba(212,175,55,0.7)' : 'rgba(255,255,255,0.55)' }}>
          {text}
        </p>
      </div>
    </div>
  );
};

const Services = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start center', 'end center'] });
  const pathLength = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });
  const path = 'M 650,180 C 430,270 250,330 300,500 C 350,670 750,650 710,820 C 670,990 280,980 300,1170 C 320,1360 750,1350 700,1530 C 660,1710 470,1780 340,1910';

  const positions = [
    'md:absolute md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6',
    'md:absolute md:top-[400px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-6',
    'md:absolute md:top-[790px] md:right-[5%] lg:right-[15%] rotate-1 md:rotate-3',
    'md:absolute md:top-[1180px] md:left-[5%] lg:left-[15%] -rotate-1 md:-rotate-3',
    'md:absolute md:top-[1570px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6',
  ];

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative w-full overflow-hidden px-6 pt-20 pb-6 font-sans md:px-12 md:pt-24 md:pb-8"
      style={{
        background: '#0a0a0a',
        backgroundImage: 'linear-gradient(rgba(212,175,55,0.02) 1px, transparent 1px), linear-gradient(to right, rgba(212,175,55,0.02) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }}
    >
      <div className="relative mx-auto max-w-6xl md:min-h-[1960px]">
        <div data-aos="fade-up" className="relative z-20 mb-14 max-w-[450px] md:absolute md:left-0 md:top-10 md:mb-0">
          <div className="mb-6 inline-block rounded-full px-5 py-1.5 text-sm font-bold" style={{ border: '1px solid rgba(212,175,55,0.25)', color: '#d4af37', background: 'rgba(212,175,55,0.05)' }}>
            {skillsContent.badge}
          </div>
          <h2 className="relative mb-5 text-3xl sm:text-4xl font-black leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
            {skillsContent.heading}
            <svg className="absolute -bottom-8 right-10 h-10 w-10" style={{ color: '#d4af37' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4 Q 10 10 15 15 M 15 15 L 10 15 M 15 15 L 15 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </h2>
          <p className="max-w-sm text-base font-medium leading-relaxed text-white/45 md:text-lg">
            {skillsContent.description}
          </p>
        </div>

        <svg className="pointer-events-none absolute left-0 top-0 z-0 hidden h-[2050px] w-full md:block" viewBox="0 0 1000 2050" preserveAspectRatio="none" aria-hidden="true">
          <path d={path} fill="none" stroke="rgba(212,175,55,0.12)" strokeWidth="2" strokeDasharray="8 10" />
          <mask id="process-path-mask">
            <motion.path d={path} fill="none" stroke="white" strokeWidth="20" style={{ pathLength }} />
          </mask>
          <path d={path} fill="none" stroke="#d4af37" strokeWidth="2" strokeDasharray="8 10" mask="url(#process-path-mask)" />
        </svg>

        <svg className="pointer-events-none absolute left-1/2 top-0 z-0 h-full w-4 -translate-x-1/2 md:hidden" viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 2,0 L 2,100" fill="none" stroke="rgba(212,175,55,0.12)" strokeWidth="4" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
          <mask id="process-path-mask-mobile">
            <motion.path d="M 2,0 L 2,100" fill="none" stroke="white" strokeWidth="4" style={{ pathLength }} vectorEffect="non-scaling-stroke" />
          </mask>
          <path d="M 2,0 L 2,100" fill="none" stroke="#d4af37" strokeWidth="4" strokeDasharray="4 6" mask="url(#process-path-mask-mobile)" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="relative z-10 flex w-full flex-col items-center gap-8 pb-12 md:block md:pb-0">
          {skillsContent.cards.map((card, index) => (
            <TagCard
              key={card.number}
              number={card.number}
              title={card.title}
              text={card.text}
              className={positions[index]}
              aosDelay={String((index + 1) * 100)}
              aosType={index % 2 === 0 ? 'fade-left' : 'fade-right'}
              pathLength={pathLength}
              containerRef={containerRef}
            />
          ))}
          <p data-aos="fade-in" data-aos-delay="700" className="pt-3 text-center font-['Caveat',cursive] text-3xl text-yellow-400 md:absolute md:left-[10%] md:top-[1700px] md:-translate-y-1/2 md:pt-0 md:text-4xl md:-rotate-6">
            {skillsContent.endText}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
