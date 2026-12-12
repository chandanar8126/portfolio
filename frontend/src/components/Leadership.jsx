import { leadershipList } from '../data/portfolioData';

const LeadershipItem = ({ item, index }) => {
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between mb-12 md:mb-16 w-full group">
      {/* Timeline dot */}
      <div
        className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 z-30 group-hover:scale-125 transition-transform duration-300"
        style={{
          background: '#d4af37',
          borderColor: '#0a0a0a',
          boxShadow: '0 0 15px rgba(212,175,55,0.6)',
        }}
      />

      {/* Card */}
      <div 
        data-aos={isEven ? "fade-right" : "fade-left"}
        className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? 'md:text-right md:order-1' : 'md:text-left md:order-2'}`}
      >
        <div
          className="rounded-2xl p-6 transition-all duration-500"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(12px)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.border = '1px solid rgba(212,175,55,0.3)';
            e.currentTarget.style.boxShadow = '0 15px 35px rgba(212,175,55,0.08)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.border = '1px solid rgba(255,255,255,0.07)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <div className={`flex flex-wrap gap-2 items-center mb-3 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
            <span className="text-[10px] font-black tracking-widest uppercase py-1 px-3 rounded-full border"
              style={{color: '#d4af37', background: 'rgba(212,175,55,0.08)', borderColor: 'rgba(212,175,55,0.2)'}}>
              {item.badge}
            </span>
          </div>
          
          <h3 className="text-white text-xl font-black mb-1 tracking-tight group-hover:text-yellow-400 transition-colors">
            {item.title}
          </h3>
          <p className="text-xs font-bold font-mono tracking-wider uppercase mb-4" style={{color: '#d4af37'}}>
            {item.role}
          </p>
          <p className="text-white/60 text-sm leading-relaxed font-medium">
            {item.description}
          </p>
        </div>
      </div>

      {/* Spacer for desktop */}
      <div className="hidden md:block w-[45%] order-2" />
    </div>
  );
};

const Leadership = () => {
  return (
    <section id="leadership" className="pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans"
      style={{background: '#0a0a0a', backgroundImage: 'linear-gradient(rgba(128,128,128,0.03) 1px, transparent 1px), linear-gradient(to right, rgba(128,128,128,0.03) 1px, transparent 1px)', backgroundSize: '80px 80px'}}>
      
      <div className="max-w-6xl mx-auto relative z-20">
        <div data-aos="fade-up" className="mb-20 text-center">
          <div className="inline-block border rounded-full px-5 py-1.5 text-sm font-bold mb-6"
            style={{borderColor: 'rgba(212,175,55,0.25)', color: 'rgba(212,175,55,0.8)', background: 'rgba(212,175,55,0.05)'}}>
            Activities
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4 uppercase">
            Leadership & <span style={{color: '#d4af37'}}>Engagement</span>
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            Coordinating events, leading team operations, and participating in tech summits.
          </p>
        </div>

        <div className="relative w-full">
          {/* Vertical center line */}
          <div
            className="absolute left-4 md:left-1/2 -translate-x-1/2 top-2 bottom-2 w-[2px]"
            style={{background: 'linear-gradient(to bottom, #d4af37, rgba(212,175,55,0.3), rgba(255,255,255,0.05))'}}
          />
          <div className="w-full">
            {leadershipList.map((item, index) => (
              <LeadershipItem key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
