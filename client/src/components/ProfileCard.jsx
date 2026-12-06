import { Download, GraduationCap, MapPin } from 'lucide-react';
import { profile } from '../data/portfolioData';

// The photo itself is painted into the card art (so the foil covers it).
// This layer holds the text and the resume button.
export default function ProfileCard() {
  return (
    <div className="legible absolute inset-0">
      <div className="absolute inset-x-[4.5cqw] top-[78cqw] bottom-[4.5cqw] rounded-[3cqw] bg-black/75 ring-1 ring-white/10" />
      <div className="absolute inset-x-[7cqw] top-[80cqw] bottom-[7cqw] flex flex-col">
        <h2 className="text-[8cqw] leading-tight font-bold tracking-tight text-white">{profile.name}</h2>
        <p className="mt-[0.6cqw] text-[4.6cqw] font-semibold text-[#e8d9b0]">{profile.role}</p>
        <p className="mt-[2cqw] flex items-center gap-[1.6cqw] text-[3.4cqw] text-[#e6e8eb]">
          <GraduationCap className="h-[4cqw] w-[4cqw] shrink-0" aria-hidden="true" />
          <span>
            {profile.education}, {profile.university}
          </span>
        </p>
        <p className="mt-[0.8cqw] flex items-center gap-[1.6cqw] text-[3.4cqw] text-[#e6e8eb]">
          <MapPin className="h-[4cqw] w-[4cqw] shrink-0" aria-hidden="true" />
          <span>{profile.location}</span>
        </p>
        <p className="mt-[2cqw] text-[3.3cqw] leading-snug text-[#d5d8dd]">{profile.intro}</p>

        <a
          href={profile.resume.href}
          download={profile.resume.fileName}
          data-no-nav
          className="silver-btn pointer-events-auto mt-auto flex items-center justify-center gap-[2cqw] rounded-[2.4cqw] py-[2.4cqw] text-[3.8cqw] font-semibold"
        >
          <Download className="h-[4.4cqw] w-[4.4cqw]" aria-hidden="true" />
          Download Resume
        </a>
      </div>
    </div>
  );
}
