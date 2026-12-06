import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

const linkClass =
  'silver-btn pointer-events-auto inline-flex items-center gap-[1.2cqw] rounded-[1.6cqw] px-[2.6cqw] py-[1.2cqw] text-[3cqw] font-medium';

export default function ProjectsCard() {
  return (
    <div className="legible absolute inset-0">
      <div className="absolute inset-[4.5cqw] rounded-[3cqw] bg-black/72 ring-1 ring-white/10" />
      <div className="absolute inset-x-[7cqw] top-[8cqw] bottom-[7cqw] flex flex-col">
        <h2 className="text-[7.6cqw] font-bold tracking-tight text-white">Featured Projects</h2>
        <ul className="mt-[4cqw] flex flex-1 flex-col justify-between gap-[2.6cqw]">
          {projects.map(project => (
            <li key={project.name} className="rounded-[3cqw] border border-white/15 bg-white/[0.06] p-[3.2cqw]">
              <div className="flex items-baseline justify-between gap-[2cqw]">
                <h3 className="text-[4.2cqw] leading-tight font-semibold text-white">{project.name}</h3>
                <span className="shrink-0 text-[2.7cqw] font-medium text-[#e8d9b0]">{project.stack}</span>
              </div>
              <p className="mt-[1cqw] text-[3cqw] leading-snug text-[#d5d8dd]">{project.description}</p>
              <ul className="mt-[1.6cqw] flex flex-wrap gap-[1.2cqw]" aria-label="Technologies used">
                {project.tags.map(tag => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/25 px-[2cqw] py-[0.5cqw] text-[2.6cqw] text-[#eceef0]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-[2cqw] flex gap-[1.6cqw]">
                <a href={project.github} target="_blank" rel="noopener noreferrer" data-no-nav className={linkClass}>
                  <FaGithub className="h-[3.4cqw] w-[3.4cqw]" aria-hidden="true" />
                  GitHub
                </a>
                {project.live ? (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" data-no-nav className={linkClass}>
                    <ExternalLink className="h-[3.4cqw] w-[3.4cqw]" aria-hidden="true" />
                    Live Demo
                  </a>
                ) : project.showLive ? (
                  <span
                    aria-disabled="true"
                    title="Live URL not added yet"
                    className={`${linkClass} cursor-not-allowed opacity-45`}
                  >
                    <ExternalLink className="h-[3.4cqw] w-[3.4cqw]" aria-hidden="true" />
                    Live Demo
                  </span>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
