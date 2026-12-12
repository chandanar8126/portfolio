import { aboutContent, personalInfo } from '../data/portfolioData';
import idPhoto from '../assets/id_photo.jpeg';



const About = () => {
  return (
    <section id="about" className="bg-black pt-16 pb-8 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      {/* Background gold glow accents */}
      <div className="absolute top-0 left-0 w-[600px] h-[400px] bg-yellow-500/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-yellow-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 md:gap-12 items-start md:items-center relative z-10">

        {/* Left Side: ID Badge */}
        <div className="flex flex-col items-center w-full md:w-[300px] shrink-0 mt-12 md:mt-0">

          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-28 left-1/2 w-2.5 h-36 bg-yellow-400/70 transform -translate-x-1/2 shadow-inner z-0" style={{ background: 'linear-gradient(to bottom, #d4af37 0%, #a07c00 100%)' }} />
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-5 h-10 bg-yellow-400/80 rounded border border-yellow-300 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(212,175,55,0.4)]" />

            {/* Badge Card */}
            <div className="w-full max-w-[250px] rounded-2xl p-2.5 relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500"
              style={{ background: 'linear-gradient(135deg, #111 0%, #1a1400 100%)', border: '1px solid rgba(212,175,55,0.3)', boxShadow: '0 20px 40px rgba(212,175,55,0.1)' }}>
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center" style={{ background: '#111' }}>
                <div className="w-8 h-2 bg-yellow-400/20 rounded-full shadow-inner" />
              </div>
              {/* Gold border top accent */}
              <div className="w-full h-1 rounded-full mb-3" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-900 border border-yellow-400/20">
                <img
                  src={idPhoto}
                  alt={`${personalInfo.name} — ${personalInfo.title}`}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              {/* Badge footer */}
              <div className="mt-3 text-center">
                <p className="text-yellow-400 text-xs font-black tracking-widest uppercase">{personalInfo.name}</p>
                <p className="text-white/40 text-[9px] tracking-wider uppercase mt-0.5">{personalInfo.title}</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-2" style={{ color: '#d4af37' }}>
            {aboutContent.heading}
          </h2>
          <p className="text-lg font-medium leading-relaxed max-w-3xl text-white/70">
            Full stack by training, AI by curiosity. I&apos;m{' '}
            <span className="text-yellow-400 text-xl font-black mx-1 tracking-wide uppercase">
              {aboutContent.bioHighlight ?? personalInfo.firstName}
            </span>
            , a developer in Bengaluru who takes ideas from first sketch to working product and keeps
            exploring impactful AI experiences across the city.
          </p>



        </div>
      </div>

      {/* Gold Wave divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20" style={{ fill: '#0a0a0a' }}>
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

    </section>
  );
};

export default About;
