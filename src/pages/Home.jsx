import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Brush,
  BookOpen,
  Sparkles,
  GraduationCap,
  Sticker,
  Trophy,
  Star,
  ArrowRight,
  Images,
} from 'lucide-react';
import Mascot, { MascotSvg } from '../components/Mascot';
import ActivityCard from '../components/ActivityCard';
import ArtworkCard from '../components/ArtworkCard';
import { CHALLENGES } from '../data/challenges';
import { useLocalArtwork } from '../hooks/useLocalArtwork';
import { soundFX } from '../utils/sound';

export default function Home() {
  const navigate = useNavigate();
  const { artworks } = useLocalArtwork({ seedSamples: true });
  const [activeFriendTip, setActiveFriendTip] = useState(
    'Tap any Doodle Friend to say hello!'
  );

  const featuredChallenges = CHALLENGES.filter((c) => c.featuredToday);
  const galleryPreview = artworks.slice(0, 3);

  return (
    <div className="bg-playful-dots min-h-screen">
      {/* ================= SECTION B: HERO ================= */}
      <section className="relative overflow-hidden pt-6 pb-16 px-4 sm:px-8">
        {/* Animated Floating Clouds & Stars */}
        <div className="pointer-events-none absolute inset-0 max-w-7xl mx-auto">
          <svg
            viewBox="0 0 180 90"
            className="w-32 sm:w-44 absolute top-4 left-2 sm:left-8 opacity-90 animate-float-cloud"
            aria-hidden="true"
          >
            <circle cx="55" cy="52" r="28" fill="#FFFFFF" stroke="#34304B" strokeWidth="4" />
            <circle cx="92" cy="40" r="34" fill="#FFFFFF" stroke="#34304B" strokeWidth="4" />
            <circle cx="130" cy="54" r="26" fill="#FFFFFF" stroke="#34304B" strokeWidth="4" />
            <rect x="46" y="50" width="90" height="30" fill="#FFFFFF" />
            <line x1="40" y1="80" x2="144" y2="80" stroke="#34304B" strokeWidth="4" strokeLinecap="round" />
          </svg>

          <svg
            viewBox="0 0 160 80"
            className="w-28 sm:w-40 absolute top-10 right-4 sm:right-12 opacity-90 animate-float-cloud"
            style={{ animationDelay: '1.5s' }}
            aria-hidden="true"
          >
            <circle cx="50" cy="48" r="24" fill="#FFFFFF" stroke="#34304B" strokeWidth="4" />
            <circle cx="85" cy="36" r="28" fill="#FFFFFF" stroke="#34304B" strokeWidth="4" />
            <circle cx="118" cy="48" r="22" fill="#FFFFFF" stroke="#34304B" strokeWidth="4" />
            <rect x="42" y="45" width="80" height="25" fill="#FFFFFF" />
            <line x1="38" y1="70" x2="132" y2="70" stroke="#34304B" strokeWidth="4" strokeLinecap="round" />
          </svg>

          <Star className="w-8 h-8 text-[#FFD84D] fill-[#FFD84D] absolute top-28 left-1/4 animate-twinkle hidden md:block" />
          <Star
            className="w-7 h-7 text-[#FF75B5] fill-[#FF75B5] absolute bottom-12 left-12 animate-twinkle hidden md:block"
            style={{ animationDelay: '0.8s' }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto bg-gradient-to-br from-[#FFFFFF] via-[#FFF4DC] to-[#EBF8FF] border-4 border-[#34304B] rounded-[42px] p-6 sm:p-10 lg:p-12 shadow-[0_14px_0_rgba(52,48,75,0.14)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Hero Text */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFD84D] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] mb-4 shadow-[0_3px_0_#34304B]"
            >
              <Sparkles className="w-4 h-4 text-[#8457FF]" />
              Imagine It. Draw It. Color It. Make It Magical!
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#34304B] leading-[1.08]"
            >
              LET YOUR{' '}
              <span className="text-[#8457FF]">IMAGINATION</span>{' '}
              <span className="text-[#FF75B5]">GO WILD!</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="mt-5 text-lg sm:text-xl font-bold text-[#4F496B] max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Grab your virtual crayons, splash some colors and turn your biggest ideas into magical masterpieces!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                type="button"
                onClick={() => {
                  soundFX.splash();
                  navigate('/draw');
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-3xl bg-[#8457FF] text-white border-4 border-[#34304B] font-display font-bold text-xl flex items-center justify-center gap-2.5 btn-cartoon cursor-pointer"
              >
                <Brush className="w-6 h-6 text-[#FFD84D]" />
                START DRAWING
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFX.pop();
                  navigate('/coloring');
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-3xl bg-[#FFD84D] text-[#34304B] border-4 border-[#34304B] font-display font-bold text-xl flex items-center justify-center gap-2.5 btn-cartoon cursor-pointer"
              >
                <BookOpen className="w-6 h-6 text-[#FF75B5]" />
                EXPLORE COLORING PAGES
              </button>
            </motion.div>
          </div>

          {/* Hero Illustrated Composition */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[290px] sm:min-h-[340px]">
            {/* Smiling Rainbow */}
            <svg
              viewBox="0 0 320 200"
              className="w-64 sm:w-80 absolute -top-2 right-0 sm:right-4 pointer-events-none"
              aria-label="Smiling rainbow"
            >
              <path d="M35 160 A125 125 0 0 1 285 160" fill="none" stroke="#FF75B5" strokeWidth="18" strokeLinecap="round" />
              <path d="M53 160 A107 107 0 0 1 267 160" fill="none" stroke="#FF9857" strokeWidth="18" strokeLinecap="round" />
              <path d="M71 160 A89 89 0 0 1 249 160" fill="none" stroke="#FFD84D" strokeWidth="18" strokeLinecap="round" />
              <path d="M89 160 A71 71 0 0 1 231 160" fill="none" stroke="#71E6B5" strokeWidth="18" strokeLinecap="round" />
              <path d="M107 160 A53 53 0 0 1 213 160" fill="none" stroke="#60C9FF" strokeWidth="18" strokeLinecap="round" />
              {/* Cute Sun on rainbow */}
              <circle cx="265" cy="48" r="24" fill="#FFD84D" stroke="#34304B" strokeWidth="3.5" />
              <circle cx="258" cy="45" r="3" fill="#34304B" />
              <circle cx="272" cy="45" r="3" fill="#34304B" />
              <path d="M258 54 Q265 60 272 54" fill="none" stroke="#34304B" strokeWidth="2.5" strokeLinecap="round" />
            </svg>

            {/* Floating Balloons */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-2 top-6 pointer-events-none"
            >
              <svg viewBox="0 0 70 110" className="w-14 sm:w-16" aria-hidden="true">
                <ellipse cx="35" cy="36" rx="24" ry="30" fill="#FF75B5" stroke="#34304B" strokeWidth="3.5" />
                <ellipse cx="26" cy="24" rx="5" ry="9" fill="#FFFFFF" opacity="0.6" />
                <path d="M35 66 Q42 84 30 104" fill="none" stroke="#34304B" strokeWidth="2.5" />
              </svg>
            </motion.div>

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
              className="absolute right-2 bottom-4 pointer-events-none"
            >
              <svg viewBox="0 0 70 110" className="w-12 sm:w-14" aria-hidden="true">
                <ellipse cx="35" cy="36" rx="22" ry="28" fill="#60C9FF" stroke="#34304B" strokeWidth="3.5" />
                <ellipse cx="27" cy="24" rx="5" ry="8" fill="#FFFFFF" opacity="0.6" />
                <path d="M35 64 Q28 82 38 102" fill="none" stroke="#34304B" strokeWidth="2.5" />
              </svg>
            </motion.div>

            {/* Paint Splashes */}
            <svg viewBox="0 0 60 60" className="w-12 h-12 absolute bottom-6 left-6 animate-wiggle pointer-events-none" aria-hidden="true">
              <path d="M30 8 C38 8 42 18 50 22 C56 26 52 38 42 40 C44 50 32 54 26 46 C14 52 8 38 16 30 C10 20 20 8 30 8 Z" fill="#FFD84D" stroke="#34304B" strokeWidth="3" />
            </svg>

            {/* Dino holding paintbrush */}
            <div className="relative z-10 mt-14">
              <MascotSvg type="dino" withBrush={true} className="w-52 h-52 sm:w-64 sm:h-64 drop-shadow-xl animate-float-slow" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION C: CHOOSE YOUR CREATIVE ADVENTURE ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-4 py-1 rounded-full bg-[#60C9FF] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] mb-3">
            6 MAGICAL PLAYGROUNDS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#34304B]">
            CHOOSE YOUR CREATIVE ADVENTURE
          </h2>
          <p className="mt-2 text-base sm:text-lg font-bold text-[#5A5478]">
            Pick any door to jump straight into drawing, coloring, stickers, or glowing magic brushes!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <ActivityCard
            title="FREE DRAWING"
            description="Draw anything you dream up with pencils, crayons, neon glow, spray paint, and rainbow brushes!"
            to="/draw"
            bgColor="#FFF0F7"
            accentColor="#FF75B5"
            icon={Brush}
            tilt="-1deg"
            illustration={<span className="text-4xl" role="img" aria-label="Art palette">🎨</span>}
          />
          <ActivityCard
            title="COLORING BOOK"
            description="Tap to fill dinosaurs, unicorns, rockets, and cupcakes with bright splashy colors!"
            to="/coloring"
            bgColor="#FFF6E5"
            accentColor="#FF9857"
            icon={BookOpen}
            tilt="1deg"
            illustration={<span className="text-4xl" role="img" aria-label="Crayon">🖍️</span>}
          />
          <ActivityCard
            title="MAGIC PAINTING"
            description="Paint with animated star sparkles, floating bubbles, fireworks, hearts, and galaxy trails!"
            to="/magic-paint"
            bgColor="#F3EEFF"
            accentColor="#8457FF"
            icon={Sparkles}
            tilt="-0.5deg"
            illustration={<span className="text-4xl" role="img" aria-label="Sparkles">✨</span>}
          />
          <ActivityCard
            title="LEARN TO DRAW"
            description="Follow easy animated step-by-step lessons to draw cute cats, rockets, dragons, and robots!"
            to="/learn"
            bgColor="#ECF8FF"
            accentColor="#60C9FF"
            icon={GraduationCap}
            tilt="1deg"
            illustration={<span className="text-4xl" role="img" aria-label="Pencil">✏️</span>}
          />
          <ActivityCard
            title="STICKER WORLD"
            description="Drag, spin, resize, and build silly worlds with cute animals, planets, crowns, and rainbows!"
            to="/stickers"
            bgColor="#EAFFF6"
            accentColor="#71E6B5"
            icon={Sticker}
            tilt="-1deg"
            illustration={<span className="text-4xl" role="img" aria-label="Star">🌟</span>}
          />
          <ActivityCard
            title="DRAWING CHALLENGES"
            description="Beat fun 2-minute art quests like Create a Friendly Monster or Design Your Dream House!"
            to="/challenges"
            bgColor="#FFFBE6"
            accentColor="#FFD84D"
            icon={Trophy}
            tilt="0.8deg"
            illustration={<span className="text-4xl" role="img" aria-label="Trophy">🏆</span>}
          />
        </div>
      </section>

      {/* ================= SECTION D: MEET THE DOODLE FRIENDS ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="bg-white border-4 border-[#34304B] rounded-[40px] p-6 sm:p-10 shadow-[0_12px_0_rgba(52,48,75,0.12)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block px-4 py-1 rounded-full bg-[#FF75B5] border-2 border-[#34304B] font-display font-bold text-xs uppercase text-[#34304B] mb-2">
                Your Creative Buddies
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#34304B]">
                MEET THE DOODLE FRIENDS
              </h2>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-[#FFF9ED] border-3 border-[#34304B] font-bold text-sm text-[#34304B] max-w-md">
              💬 {activeFriendTip}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {['dino', 'bunny', 'pip', 'robot', 'unicorn'].map((friend) => (
              <Mascot
                key={friend}
                type={friend}
                onClick={(info) => setActiveFriendTip(`${info.name} says: "${info.tagline}"`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION E: TODAY'S CREATIVE CHALLENGE ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
        <div className="bg-gradient-to-r from-[#8457FF] via-[#FF75B5] to-[#FF9857] border-4 border-[#34304B] rounded-[40px] p-6 sm:p-10 shadow-[0_12px_0_rgba(52,48,75,0.18)] text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#FFD84D] text-[#34304B] border-2 border-[#34304B] font-display font-bold text-sm mb-3">
                <Trophy className="w-4 h-4" />
                TODAY’S CREATIVE CHALLENGE
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white drop-shadow-sm">
                READY FOR A FUN ART QUEST?
              </h2>
              <p className="mt-2 text-base sm:text-lg font-bold text-white/95 max-w-xl">
                Pick a challenge prompt, start the optional timer, and create something awesome!
              </p>
            </div>

            <Link
              to="/challenges"
              onClick={() => soundFX.splash()}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-3xl bg-[#FFD84D] text-[#34304B] border-4 border-[#34304B] font-display font-bold text-lg btn-cartoon shrink-0"
            >
              Start Challenge
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredChallenges.map((ch) => (
              <div
                key={ch.id}
                className="bg-white text-[#34304B] rounded-3xl border-4 border-[#34304B] p-5 flex flex-col justify-between shadow-[0_6px_0_rgba(52,48,75,0.2)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-4xl">{ch.icon}</span>
                    <span
                      style={{ backgroundColor: ch.bgAccent }}
                      className="px-3 py-1 rounded-full border-2 border-[#34304B] text-xs font-extrabold"
                    >
                      {Math.round(ch.durationSeconds / 60)} Min Quest
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl">{ch.title}</h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#5A5478]">{ch.shortDesc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundFX.splash();
                    navigate(`/challenges?challenge=${ch.id}`);
                  }}
                  style={{ backgroundColor: ch.badgeColor }}
                  className="mt-4 w-full py-2.5 px-4 rounded-2xl border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] btn-cartoon cursor-pointer"
                >
                  Start This Challenge!
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION F: MY CREATIVE GALLERY ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div>
            <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#71E6B5] border-2 border-[#34304B] font-display font-bold text-xs uppercase text-[#34304B] mb-2">
              <Images className="w-3.5 h-3.5" />
              Saved On This Device
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#34304B]">
              MY CREATIVE GALLERY
            </h2>
          </div>

          <Link
            to="/my-art"
            onClick={() => soundFX.pop()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border-3 border-[#34304B] font-display font-bold text-base text-[#34304B] btn-cartoon self-start sm:self-auto"
          >
            View All Artwork
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryPreview.map((art) => (
            <ArtworkCard key={art.id} artwork={art} compact={true} />
          ))}
        </div>
      </section>
    </div>
  );
}
