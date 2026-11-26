import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { soundFX } from '../utils/sound';

export const MASCOT_DATA = {
  dino: {
    name: 'Dino',
    role: 'Paintbrush Explorer',
    tagline: 'Let’s splash giant colors everywhere!',
    bg: '#EAFFF6',
    border: '#71E6B5',
    badge: '#71E6B5',
  },
  bunny: {
    name: 'Bunny',
    role: 'Coloring Book Bestie',
    tagline: 'Pick cozy colors and fill every corner!',
    bg: '#FFF0F7',
    border: '#FF75B5',
    badge: '#FF75B5',
  },
  pip: {
    name: 'Pip',
    role: 'Sticker & Sketch Bird',
    tagline: 'Tweet! Let’s draw step by step together!',
    bg: '#FFF9DF',
    border: '#FFD84D',
    badge: '#FFD84D',
  },
  robot: {
    name: 'Robot',
    role: 'Magic Brush Inventor',
    tagline: 'Beep-boop! Neon and rainbow lasers ready!',
    bg: '#ECF8FF',
    border: '#60C9FF',
    badge: '#60C9FF',
  },
  unicorn: {
    name: 'Unicorn',
    role: 'Sparkle Dream Maker',
    tagline: 'Add sparkles, stars, and magic dust!',
    bg: '#F3EEFF',
    border: '#8457FF',
    badge: '#8457FF',
  },
};

export function MascotSvg({ type = 'dino', withBrush = false, className = 'w-28 h-28' }) {
  switch (type) {
    case 'dino':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Dino the green dinosaur">
          {/* Spikes */}
          <polygon points="44,48 56,24 68,46" fill="#FF9857" stroke="#34304B" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="68,42 82,18 94,42" fill="#FFD84D" stroke="#34304B" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="94,48 110,28 116,56" fill="#FF75B5" stroke="#34304B" strokeWidth="4" strokeLinejoin="round" />
          {/* Tail */}
          <path d="M40 112 Q14 114 16 90 Q32 95 45 95 Z" fill="#71E6B5" stroke="#34304B" strokeWidth="4" strokeLinejoin="round" />
          {/* Body & Head */}
          <ellipse cx="78" cy="106" rx="40" ry="32" fill="#71E6B5" stroke="#34304B" strokeWidth="4" />
          <ellipse cx="76" cy="112" rx="22" ry="18" fill="#FFF9ED" />
          <circle cx="84" cy="64" r="34" fill="#71E6B5" stroke="#34304B" strokeWidth="4" />
          {/* Eyes & cheeks */}
          <circle cx="72" cy="58" r="5.5" fill="#34304B" />
          <circle cx="96" cy="58" r="5.5" fill="#34304B" />
          <circle cx="74" cy="56" r="2" fill="#FFFFFF" />
          <circle cx="98" cy="56" r="2" fill="#FFFFFF" />
          <circle cx="63" cy="68" r="5.5" fill="#FF75B5" opacity="0.65" />
          <circle cx="105" cy="68" r="5.5" fill="#FF75B5" opacity="0.65" />
          <path d="M74 74 Q84 84 95 74" fill="none" stroke="#34304B" strokeWidth="4" strokeLinecap="round" />
          {/* Feet */}
          <ellipse cx="60" cy="136" rx="13" ry="8" fill="#71E6B5" stroke="#34304B" strokeWidth="4" />
          <ellipse cx="96" cy="136" rx="13" ry="8" fill="#71E6B5" stroke="#34304B" strokeWidth="4" />
          {/* Optional Paintbrush */}
          {withBrush && (
            <g transform="translate(106, 60) rotate(22)">
              <rect x="6" y="20" width="9" height="44" rx="4" fill="#FF9857" stroke="#34304B" strokeWidth="3.5" />
              <rect x="5" y="14" width="11" height="8" rx="2" fill="#FFD84D" stroke="#34304B" strokeWidth="3" />
              <path d="M4 15 Q10 -4 18 15 Z" fill="#8457FF" stroke="#34304B" strokeWidth="3.5" />
              <circle cx="11" cy="2" r="4" fill="#FF75B5" />
            </g>
          )}
        </svg>
      );

    case 'bunny':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Bunny the pink rabbit">
          {/* Ears */}
          <ellipse cx="58" cy="40" rx="14" ry="32" transform="rotate(-10 58 40)" fill="#FF75B5" stroke="#34304B" strokeWidth="4" />
          <ellipse cx="58" cy="42" rx="7" ry="20" transform="rotate(-10 58 42)" fill="#FFD8E8" />
          <ellipse cx="102" cy="40" rx="14" ry="32" transform="rotate(10 102 40)" fill="#FF75B5" stroke="#34304B" strokeWidth="4" />
          <ellipse cx="102" cy="42" rx="7" ry="20" transform="rotate(10 102 42)" fill="#FFD8E8" />
          {/* Body */}
          <ellipse cx="80" cy="116" rx="34" ry="26" fill="#FF75B5" stroke="#34304B" strokeWidth="4" />
          <circle cx="80" cy="78" r="36" fill="#FF75B5" stroke="#34304B" strokeWidth="4" />
          <ellipse cx="80" cy="88" rx="20" ry="15" fill="#FFF9ED" />
          {/* Face */}
          <circle cx="67" cy="72" r="5" fill="#34304B" />
          <circle cx="93" cy="72" r="5" fill="#34304B" />
          <circle cx="69" cy="70" r="1.8" fill="#FFFFFF" />
          <circle cx="95" cy="70" r="1.8" fill="#FFFFFF" />
          <polygon points="75,82 85,82 80,88" fill="#FFD84D" stroke="#34304B" strokeWidth="2.5" />
          <path d="M72 92 Q80 99 88 92" fill="none" stroke="#34304B" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'pip':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Pip the yellow bird">
          {/* Crest */}
          <path d="M76 28 Q80 12 90 22 Q96 14 96 32" fill="#FF9857" stroke="#34304B" strokeWidth="3.5" strokeLinecap="round" />
          {/* Wings */}
          <ellipse cx="38" cy="88" rx="16" ry="24" transform="rotate(24 38 88)" fill="#FFD84D" stroke="#34304B" strokeWidth="4" />
          <ellipse cx="122" cy="88" rx="16" ry="24" transform="rotate(-24 122 88)" fill="#FFD84D" stroke="#34304B" strokeWidth="4" />
          {/* Body */}
          <circle cx="80" cy="84" r="42" fill="#FFD84D" stroke="#34304B" strokeWidth="4" />
          <ellipse cx="80" cy="98" rx="24" ry="18" fill="#FFF9ED" />
          {/* Eyes & Beak */}
          <circle cx="65" cy="74" r="5.5" fill="#34304B" />
          <circle cx="95" cy="74" r="5.5" fill="#34304B" />
          <circle cx="67" cy="72" r="2" fill="#FFFFFF" />
          <circle cx="97" cy="72" r="2" fill="#FFFFFF" />
          <polygon points="71,82 89,82 80,94" fill="#FF9857" stroke="#34304B" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Feet */}
          <path d="M66 126 V140 M60 140 H72 M94 126 V140 M88 140 H100" stroke="#FF9857" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'robot':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Robot the creative robot">
          {/* Antenna */}
          <line x1="80" y1="32" x2="80" y2="16" stroke="#34304B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="80" cy="14" r="8" fill="#FFD84D" stroke="#34304B" strokeWidth="3.5" />
          {/* Head */}
          <rect x="44" y="32" width="72" height="52" rx="16" fill="#60C9FF" stroke="#34304B" strokeWidth="4" />
          {/* Visor */}
          <rect x="54" y="44" width="52" height="24" rx="10" fill="#34304B" />
          <circle cx="68" cy="56" r="5.5" fill="#71E6B5" />
          <circle cx="92" cy="56" r="5.5" fill="#FFD84D" />
          <path d="M68 74 Q80 81 92 74" fill="none" stroke="#34304B" strokeWidth="3.5" strokeLinecap="round" />
          {/* Body */}
          <rect x="48" y="88" width="64" height="48" rx="14" fill="#8457FF" stroke="#34304B" strokeWidth="4" />
          <rect x="62" y="100" width="36" height="22" rx="6" fill="#FFFFFF" stroke="#34304B" strokeWidth="3" />
          <circle cx="72" cy="111" r="4" fill="#FF75B5" />
          <circle cx="88" cy="111" r="4" fill="#FFD84D" />
          {/* Arms */}
          <path d="M48 100 H28 V116 M112 100 H132 V116" fill="none" stroke="#FF9857" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'unicorn':
    default:
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Unicorn the rainbow unicorn">
          {/* Horn */}
          <polygon points="73,38 80,10 87,38" fill="#FFD84D" stroke="#34304B" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Ears */}
          <polygon points="50,48 44,24 66,40" fill="#FFFFFF" stroke="#34304B" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="110,48 116,24 94,40" fill="#FFFFFF" stroke="#34304B" strokeWidth="4" strokeLinejoin="round" />
          {/* Body */}
          <ellipse cx="80" cy="116" rx="34" ry="26" fill="#FFFFFF" stroke="#34304B" strokeWidth="4" />
          {/* Head */}
          <circle cx="80" cy="76" r="36" fill="#FFFFFF" stroke="#34304B" strokeWidth="4" />
          {/* Rainbow mane */}
          <path d="M52 54 Q66 36 80 48 Q94 36 108 54" fill="#FF75B5" stroke="#34304B" strokeWidth="3.5" />
          <circle cx="62" cy="46" r="7" fill="#60C9FF" />
          <circle cx="98" cy="46" r="7" fill="#71E6B5" />
          {/* Face */}
          <circle cx="67" cy="73" r="5" fill="#34304B" />
          <circle cx="93" cy="73" r="5" fill="#34304B" />
          <circle cx="69" cy="71" r="1.8" fill="#FFFFFF" />
          <circle cx="95" cy="71" r="1.8" fill="#FFFFFF" />
          <ellipse cx="80" cy="92" rx="18" ry="12" fill="#FFD8E8" stroke="#34304B" strokeWidth="3" />
          <path d="M73 93 Q80 99 87 93" fill="none" stroke="#34304B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function Mascot({ type = 'dino', showCard = true, onClick }) {
  const [bouncing, setBouncing] = useState(false);
  const info = MASCOT_DATA[type] || MASCOT_DATA.dino;

  const handleTap = () => {
    soundFX.pop();
    setBouncing(true);
    setTimeout(() => setBouncing(false), 600);
    if (onClick) onClick(info);
  };

  if (!showCard) {
    return (
      <motion.div
        animate={bouncing ? { scale: [1, 1.18, 0.94, 1.06, 1], rotate: [0, -8, 8, 0] } : { y: [0, -8, 0] }}
        transition={bouncing ? { duration: 0.5 } : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.08, rotate: 3 }}
        onClick={handleTap}
        className="cursor-pointer inline-block"
      >
        <MascotSvg type={type} withBrush={type === 'dino'} className="w-40 h-40 md:w-52 md:h-52" />
      </motion.div>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={handleTap}
      whileHover={{ y: -8, rotate: 1.5 }}
      whileTap={{ scale: 0.96 }}
      style={{ backgroundColor: info.bg, borderColor: info.border }}
      className="group relative flex flex-col items-center text-center p-5 rounded-3xl border-4 card-cartoon cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#8457FF]/40"
    >
      <motion.div
        animate={bouncing ? { y: [-4, -18, 0], rotate: [0, -10, 10, 0] } : { y: [0, -6, 0] }}
        transition={bouncing ? { duration: 0.45 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <MascotSvg type={type} className="w-28 h-28" />
      </motion.div>

      <span
        style={{ backgroundColor: info.badge }}
        className="mt-2 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider text-[#34304B] border-2 border-[#34304B]"
      >
        {info.name}
      </span>
      <p className="mt-2 font-display font-bold text-base text-[#34304B]">{info.role}</p>
      <p className="mt-1 text-sm font-semibold text-[#5A5478] leading-snug">{info.tagline}</p>
    </motion.button>
  );
}
