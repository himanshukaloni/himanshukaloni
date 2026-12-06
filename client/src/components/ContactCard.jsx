import { Globe, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { contact } from '../data/portfolioData';

const ICONS = {
  email: [Mail, '#F2B8B5'],
  github: [FaGithub, '#FFFFFF'],
  linkedin: [FaLinkedin, '#4F9BE8'],
  portfolio: [Globe, '#E8D9B0']
};

export default function ContactCard() {
  return (
    <div className="legible absolute inset-0">
      <div className="absolute inset-[4.5cqw] rounded-[3cqw] bg-black/72 ring-1 ring-white/10" />
      <div className="absolute inset-x-[8cqw] top-[9cqw] bottom-[8cqw] flex flex-col">
        <h2 className="text-[8cqw] font-bold tracking-tight text-white">{contact.heading}</h2>
        <ul className="mt-[5cqw] flex flex-col gap-[3cqw]">
          {contact.links.map(({ key, label, text, href }) => {
            const [Icon, color] = ICONS[key];
            const external = !href.startsWith('mailto:');
            return (
              <li key={key}>
                <a
                  href={href}
                  data-no-nav
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="silver-btn pointer-events-auto flex items-center gap-[3.4cqw] rounded-[3cqw] px-[4cqw] py-[3cqw]"
                >
                  <Icon className="h-[6.6cqw] w-[6.6cqw] shrink-0" style={{ color }} aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-[2.9cqw] font-medium text-[#e8d9b0]">{label}</span>
                    <span className="block truncate text-[3.5cqw] font-semibold text-white">{text}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="mt-auto text-[3.8cqw] leading-snug font-medium text-[#eceef0]">{contact.closing}</p>
      </div>
    </div>
  );
}
