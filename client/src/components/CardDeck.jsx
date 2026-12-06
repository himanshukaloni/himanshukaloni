import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import HoloCard from './HoloCard';
import ProfileCard from './ProfileCard';
import SkillsCard from './SkillsCard';
import ProjectsCard from './ProjectsCard';
import ContactCard from './ContactCard';
import profilePhoto from '../assets/profile.webp';
import { profile } from '../data/portfolioData';
import useCardArt from '../utils/useCardArt';

const CARDS = [
  { id: 'profile', title: 'Profile', intensity: 0, Content: ProfileCard, art: { photo: profilePhoto, numeral: '01' } },
  { id: 'skills', title: 'Technologies', Content: SkillsCard, art: { numeral: '02' } },
  { id: 'projects', title: 'Featured Projects', Content: ProjectsCard, art: { numeral: '03' } },
  { id: 'contact', title: 'Contact', Content: ContactCard, art: { numeral: '04' } }
];

const CARD_RATIO = 63 / 88;
const DOUBLE_TAP_MS = 320;
const LOCK_MS = 700;

const variants = {
  enter: ({ dir, reduce }) => ({ opacity: 0, scale: 0.94, y: 12, rotateY: reduce ? 0 : dir > 0 ? -75 : 75 }),
  center: { opacity: 1, scale: 1, y: 0, rotateY: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  exit: ({ dir, reduce }) => ({
    opacity: 0,
    scale: 0.94,
    rotateY: reduce ? 0 : dir > 0 ? 75 : -75,
    transition: { duration: 0.32, ease: 'easeIn' }
  })
};

function useCardWidth() {
  const calc = () => {
    if (typeof window === 'undefined') return 320;
    const byWidth = window.innerWidth - 24;
    const byHeight = (window.innerHeight - 48) * CARD_RATIO;
    return Math.round(Math.max(250, Math.min(440, byWidth, byHeight)));
  };
  const [width, setWidth] = useState(calc);
  useEffect(() => {
    const onResize = () => setWidth(calc());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
}

// One holographic face: the real HoloCard (foil, glare, tilt) plus an HTML text layer
// that follows the same pointer with a matching tilt so text feels attached to the card.
function Face({ card, art, width, reduce, onNext, onPrev }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 16 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 16 });
  const tap = useRef(null);
  const press = useRef(null);
  const { Content } = card;

  const tilt = e => {
    if (reduce) return;
    if (e.pointerType === 'touch' && !e.buttons) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ry.set(x * 28);
    rx.set(-y * 28);
  };
  const rest = () => {
    rx.set(0);
    ry.set(0);
  };

  const onPointerDown = e => {
    press.current = { x: e.clientX, y: e.clientY };
    tilt(e);
  };

  const onPointerUp = e => {
    const start = press.current;
    press.current = null;
    rest();
    if (!start) return;
    if (e.target.closest('a, button, [data-no-nav]')) {
      tap.current = null;
      return;
    }
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 60) {
      tap.current = null;
      if (dx < 0) onNext();
      else onPrev();
      return;
    }
    if (Math.hypot(dx, dy) > 14) {
      tap.current = null;
      return;
    }
    const now = performance.now();
    const last = tap.current;
    if (last && now - last.t < DOUBLE_TAP_MS && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 36) {
      tap.current = null; // consume the pair so one double-tap can never navigate twice
      onNext();
    } else {
      tap.current = { t: now, x: e.clientX, y: e.clientY };
    }
  };

  return (
    <div
      className="relative select-none"
      style={{ width, touchAction: 'pan-y' }}
      onPointerMove={tilt}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerLeave={rest}
      onPointerCancel={() => {
        press.current = null;
        rest();
      }}
    >
      <HoloCard
        image={art}
        alt={`${card.title} card`}
        preset="gold"
        foilColor="#e2e6ec"
        intensity={card.intensity ?? 0}
        scale={1}
        edgeSparkle={0}
        frame={4}
        glare={0.5}
        tiltMax={14}
        hoverScale={1.04}
        radius={14}
        width={width}
        idle={!reduce}
        shadow
        style={{ display: 'block' }}
      />
      <motion.div
        className="card-overlay pointer-events-none absolute inset-0 z-10"
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      >
        <Content />
      </motion.div>
    </div>
  );
}

export default function CardDeck() {
  const reduce = useReducedMotion();
  const width = useCardWidth();
  const arts = useCardArt(CARDS.map(c => c.art));
  const [[index, dir], setState] = useState([0, 1]);
  const lock = useRef(false);

  const go = useCallback(step => {
    if (lock.current) return;
    lock.current = true;
    setTimeout(() => (lock.current = false), LOCK_MS);
    setState(([i]) => [(i + step + CARDS.length) % CARDS.length, step]);
  }, []);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const card = CARDS[index];
  const height = Math.round(width / CARD_RATIO);

  return (
    <section className="flex flex-col items-center gap-6" aria-label={`${profile.name} portfolio cards`}>
      <div style={{ perspective: 1400, width, height }} className="relative">
        {arts ? (
          <AnimatePresence mode="wait" custom={{ dir, reduce }}>
            <motion.div
              key={card.id}
              custom={{ dir, reduce }}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <Face
                card={card}
                art={arts[index]}
                width={width}
                reduce={reduce}
                onNext={() => go(1)}
                onPrev={() => go(-1)}
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <p className="pt-24 text-center text-sm text-[#8d9097]">Loading cards…</p>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        Card {index + 1} of {CARDS.length}: {card.title}
      </p>
    </section>
  );
}
