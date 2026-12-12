import { internshipsList } from '../data/portfolioData';

const InternshipCard = ({ intern, index }) => (
  <div
    data-aos="fade-up"
    data-aos-delay={index * 150}
    className="rounded-3xl p-6 md:p-8 hover:scale-[1.02] transition-all duration-500 flex flex-col justify-between group"
    style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.07)',
      backdropFilter: 'blur(12px)',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.border = '1px solid rgba(212,175,55,0.3)';
      e.currentTarget.style.boxShadow = '0 20px 50px rgba(212,175,55,0.07)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.border = '1px solid rgba(255,255,255,0.07)';
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    <div>
      <div className="flex justify-between items-start mb-6">
        <span className="text-white/40 text-xs font-mono font-bold tracking-widest uppercase">
          {intern.duration}
        </span>
        <span className="text-xs font-black tracking-widest uppercase py-1 px-3 rounded-full border"
          style={{ color: '#d4af37', background: 'rgba(212,175,55,0.08)', borderColor: 'rgba(212,175,55,0.2)' }}>
          Internship
        </span>
      </div>
      <h3 className="text-white text-2xl font-black mb-1 tracking-tight group-hover:text-yellow-400 transition-colors">
        {intern.role}
      </h3>
      <p className="text-sm font-black tracking-wide mb-6 uppercase" style={{ color: '#d4af37' }}>
        {intern.organization}
      </p>

      <div className="mb-6">
        <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2">Skills Gained:</h4>
        <ul className="text-white/80 text-sm font-medium space-y-1 pl-4 list-disc">
          {intern.skills.map((skill, i) => (
            <li key={i}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>

    <div className="pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
      <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-3">Technologies:</h4>
      <div className="flex flex-wrap gap-2">
        {intern.tech.map((t) => (
          <span
            key={t}
            className="px-3 py-1 text-xs font-mono font-bold rounded-full border transition-all"
            style={{ color: 'rgba(212,175,55,0.7)', background: 'rgba(212,175,55,0.04)', borderColor: 'rgba(212,175,55,0.12)' }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const Internships = () => {
  return (
    <section id="experience" className="pt-12 pb-12 px-6 md:px-12 w-full relative overflow-hidden font-sans" style={{ background: '#080808' }}>
      {/* Gold ambient background */}
      <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full blur-[180px] pointer-events-none" style={{ background: 'rgba(212,175,55,0.04)' }} />

      <div className="max-w-6xl mx-auto relative z-20">
        <div data-aos="fade-up" className="mb-16 md:mb-20 text-center">
          <div className="inline-block rounded-full px-5 py-1.5 text-sm font-bold mb-6"
            style={{ border: '1px solid rgba(212,175,55,0.25)', color: '#d4af37', background: 'rgba(212,175,55,0.05)' }}>
            Work Experience
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight uppercase">
            Where I have <span style={{ color: '#d4af37' }}>Worked</span>
          </h2>
          <p className="text-white/50 text-base md:text-lg font-semibold max-w-lg mx-auto">
            Practical internships where I applied engineering principles and built real-world assets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {internshipsList.map((intern, index) => (
            <InternshipCard key={intern.organization} intern={intern} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Internships;
