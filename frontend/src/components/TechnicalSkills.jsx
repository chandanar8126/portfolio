import { useRef, useState } from 'react';
import { technicalSkills } from '../data/portfolioData';

const TechnicalSkills = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const activeCategory = technicalSkills.categories[activeIndex];
  const getFileName = (category) => `${category.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.js`;
  const activeFile = getFileName(activeCategory);

  const handleTabKeyDown = (event) => {
    let nextIndex;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (activeIndex + 1) % technicalSkills.categories.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (activeIndex - 1 + technicalSkills.categories.length) % technicalSkills.categories.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = technicalSkills.categories.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="skills" className="pt-12 pb-8 px-6 md:px-12 w-full relative overflow-hidden font-sans" style={{ background: '#0a0a0a' }}>
      <div className="max-w-6xl mx-auto relative z-10">
        <div data-aos="fade-up" className="mb-8 md:mb-10">
          <p className="mb-3 font-mono text-xs text-yellow-400/70">DEVELOPER TOOLKIT / 01</p>
          <h2 className="text-3xl font-black uppercase text-white md:text-4xl">
            My <span className="text-yellow-400">Skillset</span>
          </h2>
        </div>

        <div className="overflow-hidden border border-[#3c3c3c] bg-[#1e1e1e] shadow-[0_24px_80px_rgba(0,0,0,0.4)]">
          <div className="flex h-10 items-center justify-between border-b border-[#2b2b2b] bg-[#181818] px-3 text-[11px] text-white/55">
            <div className="hidden items-center gap-4 md:flex">
              <span className="font-semibold text-white/75">Code</span>
              <span>File</span><span>Edit</span><span>Selection</span><span>View</span><span>Go</span><span>Run</span><span>Terminal</span><span>Help</span>
            </div>
            <span className="mx-auto font-medium text-white/65">chandana-portfolio - Visual Studio Code</span>
            <span className="hidden w-24 md:block" aria-hidden="true" />
          </div>

          <div className="grid min-h-[400px] md:grid-cols-[42px_205px_minmax(0,1fr)]">
            <div className="hidden flex-col items-center gap-5 border-r border-[#2b2b2b] bg-[#181818] py-4 text-white/35 md:flex" aria-hidden="true">
              <svg className="h-5 w-5 text-white/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 4.5h6l2 2H20v13H4z" /><path d="M4 8h16" /></svg>
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></svg>
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="6" cy="5" r="2" /><circle cx="18" cy="7" r="2" /><circle cx="6" cy="19" r="2" /><path d="M6 7v10M8 6h4a4 4 0 0 1 4 4v1" /></svg>
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><rect x="14" y="14" width="6" height="6" /></svg>
            </div>

            <aside className="border-b border-[#3c3c3c] bg-[#252526] md:border-b-0 md:border-r">
              <p className="hidden h-10 items-center px-4 text-[10px] font-semibold tracking-wider text-white/60 md:flex">EXPLORER</p>
              <div className="hidden h-8 items-center gap-1 px-3 text-[11px] font-semibold text-white/75 md:flex">
                <span aria-hidden="true">⌄</span> CHANDANA-PORTFOLIO
              </div>
              <div className="hidden h-7 items-center gap-1 pl-6 text-[11px] text-white/65 md:flex">
                <span aria-hidden="true">⌄</span> src
              </div>
              <div className="hidden h-7 items-center gap-1 pl-10 text-[11px] text-white/65 md:flex">
                <span aria-hidden="true">⌄</span> skills
              </div>
              <nav aria-label="Skill files" className="flex gap-1 overflow-x-auto p-2 md:flex-col md:gap-0 md:p-0">
                {technicalSkills.categories.map((category, index) => {
                  const fileName = getFileName(category);

                  return (
                    <button
                      key={category.title}
                      type="button"
                      aria-current={activeIndex === index ? 'page' : undefined}
                      onClick={() => setActiveIndex(index)}
                      className={`flex min-w-0 shrink-0 items-center gap-2 px-2 py-1.5 text-left font-mono text-[11px] transition-colors md:pl-10 ${activeIndex === index
                        ? 'bg-[#37373d] text-white'
                        : 'text-white/55 hover:bg-[#2a2d2e] hover:text-white/85'
                        }`}
                    >
                      <span className="font-bold text-[#e8c547]">JS</span>
                      <span className="truncate">{fileName}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            <div className="flex min-w-0 flex-col">
              <div role="tablist" aria-label="Open skill files" className="flex min-h-9 overflow-x-auto border-b border-[#2b2b2b] bg-[#252526]">
                {technicalSkills.categories.map((category, index) => {
                  const fileName = getFileName(category);

                  return (
                    <button
                      key={category.title}
                      ref={(element) => { tabRefs.current[index] = element; }}
                      id={`skill-tab-${index}`}
                      type="button"
                      role="tab"
                      aria-selected={activeIndex === index}
                      aria-controls="skill-panel"
                      tabIndex={activeIndex === index ? 0 : -1}
                      onClick={() => setActiveIndex(index)}
                      onKeyDown={handleTabKeyDown}
                      className={`flex h-9 shrink-0 items-center gap-2 border-r border-[#2b2b2b] px-3 font-mono text-[11px] transition-colors ${activeIndex === index
                        ? 'border-t-2 border-t-[#e8c547] bg-[#1e1e1e] text-white'
                        : 'border-t-2 border-t-transparent text-white/45 hover:bg-[#2a2d2e] hover:text-white/75'
                        }`}
                    >
                      <span className="font-bold text-[#e8c547]">JS</span>
                      {fileName}
                    </button>
                  );
                })}
              </div>

              <div className="flex h-7 items-center gap-2 border-b border-[#2b2b2b] px-4 font-mono text-[10px] text-white/45">
                <span>src</span><span>›</span><span>skills</span><span>›</span><span className="text-white/75">{activeFile}</span>
              </div>

              <div
                id="skill-panel"
                role="tabpanel"
                aria-labelledby={`skill-tab-${activeIndex}`}
                tabIndex={0}
                className="flex-1 overflow-x-auto bg-[#1e1e1e] px-3 py-5 font-mono text-xs leading-7 sm:px-5 sm:text-sm"
              >
                <div className="min-w-max">
                  <div className="flex">
                    <span className="mr-5 w-5 shrink-0 select-none text-right text-white/25">1</span>
                    <span><span className="text-violet-300">export const</span> <span className="text-sky-200">{activeFile.replace('.js', '')}</span> <span className="text-white/70">= [</span></span>
                  </div>
                  {activeCategory.skills.map((skill, index) => (
                    <div key={skill} className="flex">
                      <span className="mr-5 w-5 shrink-0 select-none text-right text-white/25">{index + 2}</span>
                      <span className="text-emerald-300">{JSON.stringify(skill)}<span className="text-white/60">{index < activeCategory.skills.length - 1 ? ',' : ''}</span></span>
                    </div>
                  ))}
                  <div className="flex">
                    <span className="mr-5 w-5 shrink-0 select-none text-right text-white/25">{activeCategory.skills.length + 2}</span>
                    <span className="text-white/70">];</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex h-6 items-center justify-between bg-[#007acc] px-3 font-mono text-[10px] text-white">
            <span className="flex items-center gap-3"><span>⑂ main*</span><span>0 errors</span><span className="hidden sm:inline">0 warnings</span></span>
            <span>{activeCategory.skills.length} entries&nbsp; | &nbsp;JavaScript&nbsp; | &nbsp;UTF-8</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;
