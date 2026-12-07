import { FaCss3Alt, FaDocker, FaGitAlt, FaGithub, FaHtml5, FaJava, FaJs, FaNodeJs, FaReact } from 'react-icons/fa';
import { SiExpress, SiMongodb, SiMysql, SiPostman, SiRedis, SiTailwindcss } from 'react-icons/si';
import { Network, Webhook } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';

const ICONS = {
  react: [FaReact, '#61DAFB'],
  javascript: [FaJs, '#F7DF1E'],
  html: [FaHtml5, '#E34F26'],
  css: [FaCss3Alt, '#2D8CE8'],
  tailwind: [SiTailwindcss, '#38BDF8'],
  node: [FaNodeJs, '#6CC24A'],
  express: [SiExpress, '#FFFFFF'],
  api: [Webhook, '#E8D9B0'],
  mongodb: [SiMongodb, '#47A248'],
  mysql: [SiMysql, '#4F9CC9'],
  java: [FaJava, '#F89820'],
  dsa: [Network, '#E8D9B0'],
  git: [FaGitAlt, '#F05032'],
  github: [FaGithub, '#FFFFFF'],
  postman: [SiPostman, '#FF6C37'],
  redis: [SiRedis, '#E8574C'],
  docker: [FaDocker, '#2496ED']
};

export default function SkillsCard() {
  return (
    <div className="legible absolute inset-0">
      <div className="absolute inset-[4.5cqw] rounded-[3cqw] bg-black/72 ring-1 ring-white/10" />
      <div className="absolute inset-x-[8cqw] top-[9cqw] bottom-[8cqw] flex flex-col">
        <h2 className="text-[8cqw] font-bold tracking-tight text-white">Technologies</h2>
        <div className="mt-[5cqw] flex flex-1 flex-col justify-between">
          {skillGroups.map(group => (
            <section key={group.title} aria-label={group.title}>
              <h3 className="mb-[1.8cqw] text-[3.6cqw] font-semibold text-[#e8d9b0]">{group.title}</h3>
              <ul className="grid grid-cols-5 gap-[1.5cqw]">
                {group.items.map(({ label, full, icon }) => {
                  const [Icon, color] = ICONS[icon];
                  return (
                    <li
                      key={label}
                      title={full || label}
                      className="flex flex-col items-center gap-[1.2cqw] rounded-[2cqw] border border-white/15 bg-white/[0.06] py-[2cqw]"
                    >
                      <Icon className="h-[7.6cqw] w-[7.6cqw]" style={{ color }} aria-hidden="true" />
                      <span className="text-[2.9cqw] leading-none font-medium text-[#eceef0]">
                        {label}
                        {full ? <span className="sr-only"> ({full})</span> : null}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
