import { ChevronLeft, ChevronRight } from 'lucide-react';

const pad = n => String(n).padStart(2, '0');

export default function Navigation({ index, total, onPrev, onNext, onJump, titles }) {
  const btn =
    'silver-btn flex h-11 w-11 items-center justify-center rounded-full disabled:opacity-40';
  return (
    <nav aria-label="Card navigation" className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-5">
        <button type="button" className={btn} onClick={onPrev} aria-label="Previous card">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <p className="min-w-[4.5rem] text-center text-sm tabular-nums text-[#d4d7dc]" aria-live="polite">
          {pad(index + 1)} / {pad(total)}
        </p>
        <button type="button" className={btn} onClick={onNext} aria-label="Next card">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div className="flex gap-2">
        {titles.map((title, i) => (
          <button
            key={title}
            type="button"
            onClick={() => onJump(i)}
            aria-label={`Go to ${title}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-[#d9c9a3]' : 'w-1.5 bg-white/30'}`}
          />
        ))}
      </div>
    </nav>
  );
}
