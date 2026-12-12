import { softSkillsList } from '../data/portfolioData';

const SoftSkillCard = ({ skill, index }) => (
  <div
    data-aos="fade-up"
    data-aos-delay={index * 100}
    className="relative rounded-xl p-5 transition-all duration-500 group flex flex-col justify-between min-h-[270px] overflow-hidden"
    style={{
      background: 'rgba(11, 17, 18, 0.92)',
      border: '1px solid rgba(255,255,255,0.1)',
      backdropFilter: 'blur(12px)',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.border = '1px solid rgba(212,175,55,0.3)';
      e.currentTarget.style.boxShadow = '0 20px 45px rgba(212,175,55,0.08)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.border = '1px solid rgba(255,255,255,0.07)';
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    <span className="absolute top-0 left-0 h-8 w-8 border-l border-t transition-all duration-500 group-hover:h-12 group-hover:w-12" style={{ borderColor: 'rgba(212,175,55,0.7)' }} aria-hidden="true" />
    <span className="absolute bottom-0 right-0 h-8 w-8 border-r border-b transition-all duration-500 group-hover:h-12 group-hover:w-12" style={{ borderColor: 'rgba(212,175,55,0.7)' }} aria-hidden="true" />

    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5 font-mono text-[10px] text-white/35">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-red-400/70" />
        <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
        <span className="h-2 w-2 rounded-full bg-green-400/70" />
      </div>
      <span className="group-hover:text-white/60 transition-colors">skill-{String(index + 1).padStart(2, '0')}.css</span>
    </div>

    <div className="flex gap-4 font-mono text-sm leading-relaxed">
      <div className="select-none text-right text-[10px] leading-7 text-white/20">
        <div>01</div>
        <div>02</div>
        <div>03</div>
        <div>04</div>
        <div>05</div>
      </div>
      <div className="min-w-0">
        <div className="text-white/35">&lt;skill&gt;</div>
        <div className="pl-4">
          <div className="text-cyan-300/80">.profile-0{index + 1} <span className="text-white/40">&#123;</span></div>
          <div className="pl-4 mt-2 text-white/80">
            <span className="text-yellow-300/80">name</span><span className="text-white/40">:</span>{' '}
            <span style={{ color: '#d4af37' }}>&quot;{skill.name}&quot;</span><span className="text-white/40">;</span>
          </div>
          <div className="pl-4 mt-3 text-white/60 font-sans text-sm leading-relaxed">
            {skill.desc}
          </div>
          <div className="mt-3 text-white/40">&#125;</div>
        </div>
        <div className="text-white/35 mt-1">&lt;/skill&gt;</div>
      </div>
    </div>

    <div className="mt-5 flex items-center justify-between font-mono text-[10px] text-white/35">
      <span>display: block;</span>
      <span className="flex items-center gap-1.5" style={{ color: '#d4af37' }}>
        <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: '#d4af37' }} />
        active
      </span>
    </div>
  </div>
);

const SoftSkills = () => {
  return (
    <section id="competencies" className="pt-12 pb-12 px-6 md:px-12 w-full relative overflow-hidden font-sans"
      style={{
        background: '#0a0a0a',
        backgroundImage: 'linear-gradient(rgba(212,175,55,0.02) 1px, transparent 1px), linear-gradient(to right, rgba(212,175,55,0.02) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }}
    >
      <div className="max-w-6xl mx-auto relative z-20">
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20 text-center">
          <div className="inline-block rounded-full px-5 py-1.5 text-sm font-bold mb-6"
            style={{ border: '1px solid rgba(212,175,55,0.25)', color: '#d4af37', background: 'rgba(212,175,55,0.05)' }}>
            Core Competencies
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4 uppercase">
            Professional <span style={{ color: '#d4af37' }}>Soft Skills</span>
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            <span className="font-mono text-white/30">&lt;competencies&gt;</span>{' '}
            Essential traits that make me an effective engineer, coordinator, and communicator.{' '}
            <span className="font-mono text-white/30">&lt;/competencies&gt;</span>
          </p>
        </div>

        <div className="mb-4 flex items-center justify-between rounded-t-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
          <span><span style={{ color: '#d4af37' }}>$</span> cat soft-skills.css</span>
          <span className="hidden sm:inline">4 rules loaded / 0 warnings</span>
        </div>

        {/* Soft Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {softSkillsList.map((skill, index) => (
            <SoftSkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoftSkills;
