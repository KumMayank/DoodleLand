import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { isReducedMotionPreferred } from './utils/sound';

const Home = lazy(() => import('./pages/Home'));
const Draw = lazy(() => import('./pages/Draw'));
const Coloring = lazy(() => import('./pages/Coloring'));
const MagicPaint = lazy(() => import('./pages/MagicPaint'));
const LearnToDraw = lazy(() => import('./pages/LearnToDraw'));
const StickerWorld = lazy(() => import('./pages/StickerWorld'));
const Challenges = lazy(() => import('./pages/Challenges'));
const MyArt = lazy(() => import('./pages/MyArt'));
const ParentInfo = lazy(() => import('./pages/ParentInfo'));

const ROUTE_TITLES = {
  '/': 'DoodleLand – The Magical Art & Painting Playground for Kids',
  '/draw': 'Drawing Studio – DoodleLand',
  '/coloring': 'Coloring Book – DoodleLand',
  '/magic-paint': 'Magic Painting – DoodleLand',
  '/learn': 'Learn to Draw – DoodleLand',
  '/stickers': 'Sticker World – DoodleLand',
  '/challenges': 'Drawing Challenges – DoodleLand',
  '/my-art': 'My Art Gallery – DoodleLand',
  '/parents': 'Parent Information & Privacy – DoodleLand',
};

function PageMetaUpdater() {
  const location = useLocation();
  useEffect(() => {
    document.title = ROUTE_TITLES[location.pathname] || ROUTE_TITLES['/'];
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);
  return null;
}

function LoadingSplash() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
      <div className="w-16 h-16 rounded-3xl bg-[#FFD84D] border-4 border-[#34304B] animate-bounce flex items-center justify-center font-display font-bold text-2xl">
        🎨
      </div>
      <p className="mt-4 font-display font-bold text-xl text-[#8457FF]">
        Opening Your Magical Studio...
      </p>
    </div>
  );
}

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(() => isReducedMotionPreferred());

  return (
    <BrowserRouter>
      <PageMetaUpdater />
      <div className={`min-h-screen flex flex-col bg-[#FFF9ED] ${reducedMotion ? 'reduce-motion' : ''}`}>
        <Header onReducedMotionChange={setReducedMotion} />
        <main className="flex-1">
          <Suspense fallback={<LoadingSplash />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/draw" element={<Draw />} />
              <Route path="/coloring" element={<Coloring />} />
              <Route path="/magic-paint" element={<MagicPaint />} />
              <Route path="/learn" element={<LearnToDraw />} />
              <Route path="/stickers" element={<StickerWorld />} />
              <Route path="/challenges" element={<Challenges />} />
              <Route path="/my-art" element={<MyArt />} />
              <Route path="/parents" element={<ParentInfo />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
