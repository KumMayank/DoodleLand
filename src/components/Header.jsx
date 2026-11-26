import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Brush,
  BookOpen,
  GraduationCap,
  Trophy,
  Images,
  Home,
  Sparkles,
  Volume2,
  VolumeX,
  Menu,
  X,
  Accessibility,
} from 'lucide-react';
import {
  isReducedMotionPreferred,
  isSoundEnabled,
  setReducedMotionPreferred,
  setSoundEnabled,
  soundFX,
} from '../utils/sound';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, color: '#8457FF' },
  { to: '/draw', label: 'Draw', icon: Brush, color: '#FF75B5' },
  { to: '/coloring', label: 'Coloring Pages', icon: BookOpen, color: '#FF9857' },
  { to: '/learn', label: 'Learn to Draw', icon: GraduationCap, color: '#60C9FF' },
  { to: '/challenges', label: 'Challenges', icon: Trophy, color: '#FFD84D' },
  { to: '/my-art', label: 'My Art', icon: Images, color: '#71E6B5' },
];

export default function Header({ onReducedMotionChange }) {
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const [reducedMotion, setReducedMotion] = useState(() => isReducedMotionPreferred());
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) soundFX.pop();
  };

  const toggleMotion = () => {
    const next = !reducedMotion;
    setReducedMotion(next);
    setReducedMotionPreferred(next);
    if (onReducedMotionChange) onReducedMotionChange(next);
    soundFX.pop();
  };

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 pb-2 bg-[#FFF9ED]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto bg-white border-4 border-[#34304B] rounded-full px-4 sm:px-6 py-2.5 shadow-[0_6px_0_rgba(52,48,75,0.16)] flex items-center justify-between gap-3">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => soundFX.pop()}
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#8457FF] border-3 border-[#34304B] flex items-center justify-center shadow-[0_3px_0_#34304B] group-hover:rotate-6 transition-transform">
            <Sparkles className="w-6 h-6 text-[#FFD84D]" />
          </div>
          <div className="leading-none">
            <span className="font-display font-bold text-xl sm:text-2xl text-[#34304B] tracking-tight">
              Doodle<span className="text-[#FF75B5]">Land</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => soundFX.pop()}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3.5 py-2 rounded-full font-bold text-sm transition-all ${
                  isActive
                    ? 'bg-[#FFD84D] text-[#34304B] border-2 border-[#34304B] shadow-[0_3px_0_#34304B]'
                    : 'text-[#34304B] hover:bg-[#FFF2D6]'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundOn ? 'Sound On (Click to mute)' : 'Sound Muted (Click to turn on)'}
            className={`w-10 h-10 rounded-full border-3 border-[#34304B] flex items-center justify-center transition-transform hover:scale-105 cursor-pointer ${
              soundOn ? 'bg-[#71E6B5]' : 'bg-[#F3F0FA]'
            }`}
          >
            {soundOn ? <Volume2 className="w-5 h-5 text-[#34304B]" /> : <VolumeX className="w-5 h-5 text-[#34304B]" />}
          </button>

          <button
            type="button"
            onClick={toggleMotion}
            aria-label={reducedMotion ? 'Enable animations' : 'Reduce animations'}
            title={reducedMotion ? 'Reduced Motion: ON' : 'Reduced Motion: OFF'}
            className={`hidden sm:flex w-10 h-10 rounded-full border-3 border-[#34304B] items-center justify-center transition-transform hover:scale-105 cursor-pointer ${
              reducedMotion ? 'bg-[#FFD84D]' : 'bg-[#F3F0FA]'
            }`}
          >
            <Accessibility className="w-5 h-5 text-[#34304B]" />
          </button>

          <button
            type="button"
            onClick={() => {
              soundFX.splash();
              navigate('/draw');
            }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF75B5] via-[#FF9857] to-[#FFD84D] border-3 border-[#34304B] font-display font-bold text-sm sm:text-base text-[#34304B] btn-cartoon cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            START CREATING!
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="lg:hidden w-10 h-10 rounded-full bg-[#60C9FF] border-3 border-[#34304B] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden mt-3 max-w-7xl mx-auto bg-white border-4 border-[#34304B] rounded-3xl p-4 shadow-[0_10px_0_rgba(52,48,75,0.16)] grid grid-cols-2 gap-2.5"
        >
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => {
                soundFX.pop();
                setMobileOpen(false);
              }}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-3 rounded-2xl font-bold text-sm border-2 ${
                  isActive
                    ? 'bg-[#FFD84D] border-[#34304B] text-[#34304B]'
                    : 'bg-[#FFF9ED] border-transparent text-[#34304B]'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigate('/draw');
            }}
            className="col-span-2 mt-1 py-3 rounded-2xl bg-[#FF75B5] text-[#34304B] border-3 border-[#34304B] font-display font-bold text-base btn-cartoon"
          >
            ✨ START CREATING!
          </button>
        </nav>
      )}
    </header>
  );
}
