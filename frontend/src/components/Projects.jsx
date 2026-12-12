import { projects, socialLinks } from '../data/portfolioData';

const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const ProjectCard = ({ project, aosDelay }) => (
  <div
    data-aos="fade-up"
    data-aos-delay={aosDelay}
    className="relative rounded-2xl p-[1px] group transition-all duration-500"
    style={{
      background: project.isFlagship
        ? 'linear-gradient(135deg, rgba(212,175,55,0.4), rgba(255,255,255,0.05), rgba(212,175,55,0.2))'
        : 'rgba(255,255,255,0.07)',
    }}
  >
    <div className="rounded-2xl p-6 md:p-8 h-full backdrop-blur-md transition-all duration-500"
      style={{ background: project.isFlagship ? 'rgba(10,8,0,0.97)' : 'rgba(12,12,12,0.92)' }}>
      {/* Badge */}
      {project.badge && (
        <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full border mb-4"
          style={{ color: '#d4af37', background: 'rgba(212,175,55,0.08)', borderColor: 'rgba(212,175,55,0.2)' }}>
          {project.badge}
        </span>
      )}

      {/* Number + Title */}
      <div className="flex items-baseline gap-3 md:gap-4 mb-4">
        <span className="text-4xl md:text-5xl font-black font-serif italic shrink-0" style={{ color: 'rgba(212,175,55,0.1)' }}>
          {project.number}
        </span>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight min-w-0">{project.title}</h3>
      </div>

      {/* Description */}
      <p className="text-white/55 text-sm md:text-base leading-relaxed mb-6 max-w-2xl font-medium">
        {project.description}
      </p>

      {/* Tech Tags */}
      <div className="flex flex-wrap gap-2 mb-8">
        {project.techTags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-xs font-bold rounded-full border cursor-default transition-all duration-300"
            style={{
              color: 'rgba(212,175,55,0.7)',
              background: 'rgba(212,175,55,0.04)',
              borderColor: 'rgba(212,175,55,0.12)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(212,175,55,0.12)';
              e.currentTarget.style.color = '#d4af37';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(212,175,55,0.04)';
              e.currentTarget.style.color = 'rgba(212,175,55,0.7)';
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold transition-all duration-300 group/btn"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,1)'; e.currentTarget.style.color = '#000'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = '#fff'; }}
          >
            <GitHubIcon />
            GitHub
          </a>
        )}

        {project.links.demo && (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full text-black text-sm font-semibold transition-all duration-300"
            style={{ background: '#d4af37' }}
            onMouseEnter={e => e.currentTarget.style.background = '#ffe47a'}
            onMouseLeave={e => e.currentTarget.style.background = '#d4af37'}
          >
            <ExternalLinkIcon />
            Live Demo
          </a>
        )}
      </div>
    </div>
  </div>
);

const Projects = () => {
  return (
    <section id="projects" className="pt-6 pb-12 px-6 md:px-12 md:pt-8 w-full relative overflow-hidden font-sans"
      style={{ background: '#0a0a0a', backgroundImage: 'linear-gradient(rgba(212,175,55,0.03) 1px, transparent 1px), linear-gradient(to right, rgba(212,175,55,0.03) 1px, transparent 1px)', backgroundSize: '80px 80px' }}>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20">
          <div className="inline-block rounded-full px-5 py-1.5 text-sm font-bold mb-8 shadow-sm"
            style={{ border: '1px solid rgba(212,175,55,0.25)', color: '#d4af37', background: 'rgba(212,175,55,0.05)' }}>
            Featured Projects
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight">
            Work that speaks<br className="hidden md:block" /> for <span style={{ color: '#d4af37' }}>itself</span>
          </h2>
          <p className="text-white/40 text-base md:text-lg max-w-lg font-medium leading-relaxed">
            A selection of ML/AI and full-stack projects that showcase my ability to train, deploy, and integrate intelligent systems.
          </p>
        </div>

        {/* Project Cards */}
        <div className="flex flex-col gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              aosDelay={String((index + 1) * 100)}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <div data-aos="fade-up" data-aos-delay="500" className="mt-16 flex justify-center">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full flex-wrap items-center justify-center gap-3 rounded-full px-5 py-4 text-center text-sm font-bold transition-all duration-500 sm:w-auto sm:text-base md:px-8 md:text-lg"
            style={{ border: '1px solid rgba(212,175,55,0.25)', color: '#d4af37' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#d4af37'; e.currentTarget.style.color = '#000'; e.currentTarget.style.boxShadow = '0 0 30px rgba(212,175,55,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#d4af37'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <GitHubIcon />
            <span className="min-w-0">Explore All My Repositories</span>
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
