
import { personalInfo, socialLinks } from '../data/portfolioData';

const Footer = () => (
    <footer className="border-t border-white/10 bg-[#080808] px-6 py-7 text-xs text-white/35 md:px-12">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-4 md:flex-row md:items-center">
            <p>{personalInfo.name} <span className="text-white/15">/</span> Full Stack Developer &amp; AI/ML Enthusiast</p>
            <div className="flex gap-5 font-mono uppercase tracking-widest">
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-yellow-400">GitHub</a>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-yellow-400">LinkedIn</a>
                <a href="#home" className="transition-colors hover:text-yellow-400">Back to top</a>
            </div>
        </div>
    </footer>
);

export default Footer;