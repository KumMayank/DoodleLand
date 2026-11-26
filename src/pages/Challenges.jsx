import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Trophy, Timer, Play, Pause, RotateCcw, CheckCircle2, Save, Download } from 'lucide-react';
import DrawingCanvas from '../components/DrawingCanvas';
import BrushToolbar, { DRAWING_TOOLS } from '../components/BrushToolbar';
import ColorPalette from '../components/ColorPalette';
import Celebration from '../components/Celebration';
import { CHALLENGES } from '../data/challenges';
import { saveArtwork } from '../utils/storage';
import { downloadDataUrl } from '../utils/canvasExport';
import { soundFX } from '../utils/sound';

const CHALLENGE_TOOLS = DRAWING_TOOLS.filter((t) =>
  ['pencil', 'brush', 'crayon', 'rainbow', 'neon', 'eraser', 'fill'].includes(t.id)
);

export default function Challenges() {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('challenge');

  const engineRef = useRef(null);
  const containerRef = useRef(null);

  const [selectedChallenge, setSelectedChallenge] = useState(
    () => CHALLENGES.find((c) => c.id === initialId) || CHALLENGES[0]
  );
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(selectedChallenge.durationSeconds);
  const [running, setRunning] = useState(false);

  const [tool, setTool] = useState('brush');
  const [color, setColor] = useState('#8457FF');
  const [brushSize, setBrushSize] = useState(14);
  const [historyState, setHistoryState] = useState({ canUndo: false, canRedo: false });
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationMsg, setCelebrationMsg] = useState('YAY! YOU COMPLETED THE CHALLENGE!');

  useEffect(() => {
    if (!running || !timerEnabled) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      setCelebrationMsg('TIME’S UP! YOU CREATED AN AWESOME CHALLENGE ARTWORK!');
      setShowCelebration(true);
      return;
    }
    const id = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [running, timerEnabled, secondsLeft]);

  const chooseChallenge = (ch) => {
    soundFX.pop();
    setSelectedChallenge(ch);
    setSecondsLeft(ch.durationSeconds);
    setRunning(false);
    engineRef.current?.clear('#FFFFFF');
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const handleSaveChallenge = async () => {
    if (!engineRef.current) return;
    const dataUrl = await engineRef.current.exportCompositePng([]);
    await saveArtwork({
      title: selectedChallenge.title,
      dataUrl,
      mode: 'challenge',
    });
    setRunning(false);
    setCelebrationMsg('YAY! YOU CREATED A MASTERPIECE!');
    setShowCelebration(true);
  };

  const handleFinishNow = () => {
    setRunning(false);
    setCelebrationMsg(`HOORAY! CHALLENGE "${selectedChallenge.title.toUpperCase()}" COMPLETE!`);
    setShowCelebration(true);
  };

  return (
    <div className="min-h-screen bg-playful-dots px-3 sm:px-6 py-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Challenge Selector */}
        <div className="bg-white border-4 border-[#34304B] rounded-[34px] p-5 sm:p-6 shadow-[0_8px_0_rgba(52,48,75,0.12)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFD84D] border-2 border-[#34304B] font-display font-bold text-xs uppercase text-[#34304B] mb-2">
                <Trophy className="w-3.5 h-3.5" />
                Kid-Friendly Art Quests
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#34304B]">
                DRAWING CHALLENGES
              </h1>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  soundFX.pop();
                  setTimerEnabled((v) => !v);
                  setRunning(false);
                }}
                className={`px-4 py-2 rounded-full border-3 border-[#34304B] font-bold text-xs cursor-pointer ${
                  timerEnabled ? 'bg-[#60C9FF]' : 'bg-[#FFF9ED]'
                }`}
              >
                {timerEnabled ? '⏱️ Timer: ON' : '⏱️ Timer: OFF (Relaxed Mode)'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CHALLENGES.map((ch) => {
              const active = selectedChallenge.id === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => chooseChallenge(ch)}
                  style={{ backgroundColor: active ? ch.bgAccent : '#FFF9ED' }}
                  className={`p-3.5 rounded-2xl border-3 text-left flex items-center gap-3 transition-all cursor-pointer ${
                    active ? 'border-[#8457FF] ring-3 ring-[#FFD84D]' : 'border-[#34304B] hover:bg-white'
                  }`}
                >
                  <span className="text-3xl shrink-0">{ch.icon}</span>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-[#34304B] truncate">{ch.title}</p>
                    <p className="text-xs font-bold text-[#6E678C]">
                      {Math.round(ch.durationSeconds / 60)} min challenge
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Challenge Prompt & Timer Bar */}
        <div className="bg-gradient-to-r from-[#8457FF] to-[#FF75B5] border-4 border-[#34304B] rounded-[30px] p-5 text-white shadow-[0_8px_0_rgba(52,48,75,0.16)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="font-display font-bold text-2xl flex items-center gap-2">
              <span>{selectedChallenge.icon}</span>
              {selectedChallenge.title}
            </p>
            <p className="mt-1 text-sm sm:text-base font-bold text-white/95">
              Mission: {selectedChallenge.prompt}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {timerEnabled && (
              <div className="flex items-center gap-2 bg-white text-[#34304B] border-3 border-[#34304B] rounded-2xl px-4 py-2">
                <Timer className="w-5 h-5 text-[#8457FF]" />
                <span className="font-display font-bold text-xl tabular-nums">
                  {formatTime(secondsLeft)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.pop();
                    setRunning((r) => !r);
                  }}
                  className="ml-1 px-2.5 py-1 rounded-xl bg-[#FFD84D] border-2 border-[#34304B] font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {running ? 'Pause' : 'Start'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.pop();
                    setRunning(false);
                    setSecondsLeft(selectedChallenge.durationSeconds);
                  }}
                  aria-label="Reset timer"
                  className="p-1.5 rounded-xl bg-[#F3F0FA] border-2 border-[#34304B] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleFinishNow}
              className="px-4 py-2.5 rounded-2xl bg-[#FFD84D] text-[#34304B] border-3 border-[#34304B] font-display font-bold text-sm flex items-center gap-1.5 btn-cartoon cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              I’m Done!
            </button>
          </div>
        </div>

        {/* Drawing Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <aside className="lg:col-span-3 bg-white border-4 border-[#34304B] rounded-[30px] p-4 shadow-[0_8px_0_rgba(52,48,75,0.12)] space-y-4">
            <div>
              <h2 className="font-display font-bold text-sm uppercase text-[#6E678C] mb-2">Tools</h2>
              <BrushToolbar activeTool={tool} onSelectTool={setTool} tools={CHALLENGE_TOOLS} />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Brush Size</span>
                <span>{brushSize}px</span>
              </div>
              <input
                type="range"
                min="4"
                max="40"
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-full kid-slider"
              />
            </div>

            <div>
              <h2 className="font-display font-bold text-sm uppercase text-[#6E678C] mb-2">Colors</h2>
              <ColorPalette selectedColor={color} onSelectColor={setColor} />
            </div>
          </aside>

          <main className="lg:col-span-9 space-y-3">
            <div className="flex flex-wrap justify-between items-center gap-2 bg-white border-4 border-[#34304B] rounded-2xl px-4 py-2.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => engineRef.current?.undo()}
                  disabled={!historyState.canUndo}
                  className="px-3.5 py-1.5 rounded-xl bg-[#FFF9ED] border-2 border-[#34304B] font-bold text-xs disabled:opacity-40 cursor-pointer"
                >
                  Undo
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.redo()}
                  disabled={!historyState.canRedo}
                  className="px-3.5 py-1.5 rounded-xl bg-[#FFF9ED] border-2 border-[#34304B] font-bold text-xs disabled:opacity-40 cursor-pointer"
                >
                  Redo
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.clear('#FFFFFF')}
                  className="px-3.5 py-1.5 rounded-xl bg-[#FFE4EE] border-2 border-[#34304B] font-bold text-xs cursor-pointer"
                >
                  Clear
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleSaveChallenge}
                  className="px-4 py-1.5 rounded-xl bg-[#71E6B5] border-2 border-[#34304B] font-display font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Artwork
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!engineRef.current) return;
                    const url = await engineRef.current.exportCompositePng([]);
                    downloadDataUrl(url, `challenge-${selectedChallenge.id}`);
                  }}
                  className="px-4 py-1.5 rounded-xl bg-[#60C9FF] border-2 border-[#34304B] font-display font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  PNG
                </button>
              </div>
            </div>

            <DrawingCanvas
              ref={engineRef}
              containerRef={containerRef}
              width={1100}
              height={720}
              tool={tool}
              color={color}
              brushSize={brushSize}
              onHistoryChange={setHistoryState}
            />
          </main>
        </div>
      </div>

      <Celebration
        show={showCelebration}
        title={celebrationMsg}
        onClose={() => setShowCelebration(false)}
      />
    </div>
  );
}
