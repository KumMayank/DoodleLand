import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
  Save,
  Download,
} from 'lucide-react';
import DrawingCanvas from '../components/DrawingCanvas';
import ColorPalette from '../components/ColorPalette';
import Celebration from '../components/Celebration';
import { DRAWING_TUTORIALS, TUTORIAL_CATEGORIES } from '../data/drawingTutorials';
import { saveArtwork } from '../utils/storage';
import { downloadDataUrl } from '../utils/canvasExport';
import { soundFX } from '../utils/sound';

export default function LearnToDraw() {
  const engineRef = useRef(null);
  const containerRef = useRef(null);

  const [category, setCategory] = useState('All');
  const [selectedTutorial, setSelectedTutorial] = useState(DRAWING_TUTORIALS[0]);
  const [stepIndex, setStepIndex] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [showFinal, setShowFinal] = useState(false);
  const [showTraceGuide, setShowTraceGuide] = useState(true);

  const [color, setColor] = useState('#34304B');
  const [brushSize, setBrushSize] = useState(10);
  const [tool, setTool] = useState('brush');
  const [historyState, setHistoryState] = useState({ canUndo: false, canRedo: false });
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationText, setCelebrationText] = useState('YAY! YOU LEARNED A NEW DRAWING!');

  const filteredTutorials =
    category === 'All'
      ? DRAWING_TUTORIALS
      : DRAWING_TUTORIALS.filter((t) => t.category === category);

  const currentStep = selectedTutorial.steps[stepIndex];
  const visibleSteps = showFinal
    ? selectedTutorial.steps
    : selectedTutorial.steps.slice(0, stepIndex + 1);

  const selectTutorial = (tut) => {
    soundFX.pop();
    setSelectedTutorial(tut);
    setStepIndex(0);
    setShowFinal(false);
    setReplayKey((k) => k + 1);
    engineRef.current?.clear('#FFFFFF');
  };

  const handleNext = () => {
    soundFX.pop();
    if (stepIndex < selectedTutorial.steps.length - 1) {
      setStepIndex((i) => i + 1);
      setReplayKey((k) => k + 1);
    } else {
      setCelebrationText(`AWESOME! YOU FINISHED DRAWING ${selectedTutorial.title.toUpperCase()}!`);
      setShowCelebration(true);
    }
  };

  const handlePrev = () => {
    soundFX.pop();
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
      setReplayKey((k) => k + 1);
    }
  };

  const handleSavePractice = async () => {
    if (!engineRef.current) return;
    const dataUrl = await engineRef.current.exportCompositePng([]);
    await saveArtwork({
      title: `My ${selectedTutorial.title} Lesson`,
      dataUrl,
      mode: 'learn',
    });
    setCelebrationText('YAY! YOU CREATED A MASTERPIECE!');
    setShowCelebration(true);
  };

  return (
    <div className="min-h-screen bg-playful-dots px-3 sm:px-6 py-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border-4 border-[#34304B] rounded-[32px] p-5 sm:p-6 shadow-[0_8px_0_rgba(52,48,75,0.12)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#60C9FF] border-2 border-[#34304B] font-display font-bold text-xs uppercase text-[#34304B] mb-2">
              Step-by-Step Academy
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#34304B]">
              LEARN TO DRAW
            </h1>
            <p className="mt-1 text-base font-bold text-[#5A5478]">
              Watch each animated stroke, turn on tracing mode if you want a helper guide, and draw step by step!
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TUTORIAL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundFX.pop();
                  setCategory(cat);
                }}
                className={`px-4 py-2 rounded-full border-3 border-[#34304B] font-display font-bold text-sm cursor-pointer ${
                  category === cat ? 'bg-[#8457FF] text-white' : 'bg-[#FFF9ED] text-[#34304B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tutorial Selector Strip */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {filteredTutorials.map((tut) => {
            const active = selectedTutorial.id === tut.id;
            return (
              <button
                key={tut.id}
                type="button"
                onClick={() => selectTutorial(tut)}
                style={{ backgroundColor: active ? tut.accent : '#FFFFFF' }}
                className={`shrink-0 px-4 py-3 rounded-2xl border-3 border-[#34304B] flex items-center gap-3 cursor-pointer transition-transform ${
                  active ? 'shadow-[0_4px_0_#34304B] -translate-y-0.5 ring-3 ring-[#FFD84D]' : 'hover:scale-102'
                }`}
              >
                <svg viewBox="0 0 400 300" className="w-12 h-10 bg-white rounded-lg border-2 border-[#34304B] p-1">
                  {tut.steps.flatMap((st, si) =>
                    st.paths.map((p, pi) => (
                      <path
                        key={`${si}-${pi}`}
                        d={p.d}
                        fill="none"
                        stroke={p.stroke}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ))
                  )}
                </svg>
                <div className="text-left">
                  <p className="font-display font-bold text-sm text-[#34304B]">{tut.title}</p>
                  <p className="text-xs font-bold text-[#4E4869]">{tut.steps.length} Steps</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Step Guide + Practice Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Animated Step Viewer */}
          <section className="lg:col-span-5 bg-white border-4 border-[#34304B] rounded-[34px] p-5 shadow-[0_8px_0_rgba(52,48,75,0.12)] space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full bg-[#FFD84D] border-2 border-[#34304B] font-display font-bold text-xs">
                Step {stepIndex + 1} of {selectedTutorial.steps.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  soundFX.pop();
                  setShowFinal((v) => !v);
                }}
                className="px-3 py-1.5 rounded-full bg-[#F3EEFF] border-2 border-[#34304B] font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                {showFinal ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showFinal ? 'Current Step' : 'Show Final Drawing'}
              </button>
            </div>

            {/* Animated SVG Preview */}
            <div className="bg-[#FFF9ED] border-3 border-[#34304B] rounded-3xl p-4">
              <svg
                key={`${selectedTutorial.id}-${stepIndex}-${replayKey}-${showFinal}`}
                viewBox="0 0 400 300"
                className="w-full h-auto"
              >
                {visibleSteps.map((st, sIdx) => {
                  const isNewest = !showFinal && sIdx === stepIndex;
                  return st.paths.map((p, pIdx) => (
                    <motion.path
                      key={`${sIdx}-${pIdx}`}
                      d={p.d}
                      fill="none"
                      stroke={p.stroke}
                      strokeWidth={isNewest ? 8 : 6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity={isNewest ? 1 : 0.45}
                      initial={isNewest ? { pathLength: 0 } : { pathLength: 1 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, ease: 'easeInOut', delay: isNewest ? pIdx * 0.15 : 0 }}
                    />
                  ));
                })}
              </svg>
            </div>

            <div className="p-4 rounded-2xl bg-[#ECF8FF] border-3 border-[#34304B]">
              <h2 className="font-display font-bold text-xl text-[#34304B]">{currentStep.title}</h2>
              <p className="mt-1 text-sm font-bold text-[#4E4869]">{currentStep.instruction}</p>
            </div>

            {/* Step Controls */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={stepIndex === 0}
                className="px-4 py-3 rounded-2xl bg-[#FFF9ED] border-3 border-[#34304B] font-display font-bold text-sm flex items-center gap-1 btn-cartoon disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFX.pop();
                  setReplayKey((k) => k + 1);
                }}
                className="px-4 py-3 rounded-2xl bg-[#FFD84D] border-3 border-[#34304B] font-display font-bold text-sm flex items-center gap-1.5 btn-cartoon cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Replay
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="flex-1 px-4 py-3 rounded-2xl bg-[#71E6B5] border-3 border-[#34304B] font-display font-bold text-sm flex items-center justify-center gap-1.5 btn-cartoon cursor-pointer"
              >
                {stepIndex === selectedTutorial.steps.length - 1 ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    I Finished!
                  </>
                ) : (
                  <>
                    Next Step
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </section>

          {/* Practice Mode Canvas */}
          <section className="lg:col-span-7 space-y-4">
            <div className="bg-white border-4 border-[#34304B] rounded-3xl p-4 shadow-[0_6px_0_rgba(52,48,75,0.12)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-display font-bold text-lg text-[#34304B]">
                  Practice Mode
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.pop();
                    setShowTraceGuide((v) => !v);
                  }}
                  className={`px-3.5 py-1.5 rounded-full border-2 border-[#34304B] font-bold text-xs cursor-pointer ${
                    showTraceGuide ? 'bg-[#FFD84D]' : 'bg-[#FFF9ED]'
                  }`}
                >
                  {showTraceGuide ? '✨ Trace Guide: ON' : 'Trace Guide: OFF'}
                </button>
                <button
                  type="button"
                  onClick={() => setTool((t) => (t === 'eraser' ? 'brush' : 'eraser'))}
                  className={`px-3.5 py-1.5 rounded-full border-2 border-[#34304B] font-bold text-xs cursor-pointer ${
                    tool === 'eraser' ? 'bg-[#FF75B5]' : 'bg-[#FFF9ED]'
                  }`}
                >
                  {tool === 'eraser' ? 'Using Eraser' : 'Eraser'}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => engineRef.current?.undo()}
                  disabled={!historyState.canUndo}
                  className="px-3 py-1.5 rounded-xl bg-[#FFF9ED] border-2 border-[#34304B] font-bold text-xs disabled:opacity-40 cursor-pointer"
                >
                  Undo
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.clear('#FFFFFF')}
                  className="px-3 py-1.5 rounded-xl bg-[#FFE4EE] border-2 border-[#34304B] font-bold text-xs cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={handleSavePractice}
                  className="px-3.5 py-1.5 rounded-xl bg-[#71E6B5] border-2 border-[#34304B] font-display font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!engineRef.current) return;
                    const dataUrl = await engineRef.current.exportCompositePng([]);
                    downloadDataUrl(dataUrl, `learn-${selectedTutorial.id}`);
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-[#60C9FF] border-2 border-[#34304B] font-display font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  PNG
                </button>
              </div>
            </div>

            <DrawingCanvas
              ref={engineRef}
              containerRef={containerRef}
              width={800}
              height={600}
              tool={tool}
              color={color}
              brushSize={brushSize}
              onHistoryChange={setHistoryState}
              overlay={
                showTraceGuide ? (
                  <svg
                    viewBox="0 0 400 300"
                    className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
                  >
                    {visibleSteps.flatMap((st, si) =>
                      st.paths.map((p, pi) => (
                        <path
                          key={`trace-${si}-${pi}`}
                          d={p.d}
                          fill="none"
                          stroke="#8457FF"
                          strokeWidth="5"
                          strokeDasharray="6 6"
                          strokeLinecap="round"
                        />
                      ))
                    )}
                  </svg>
                ) : null
              }
            />

            <div className="bg-white border-4 border-[#34304B] rounded-3xl p-4 shadow-[0_6px_0_rgba(52,48,75,0.12)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-sm">Pick Color &amp; Brush Size</span>
                <div className="flex items-center gap-2 w-44">
                  <Sparkles className="w-4 h-4 text-[#8457FF] shrink-0" />
                  <input
                    type="range"
                    min="4"
                    max="28"
                    value={brushSize}
                    onChange={(e) => setBrushSize(Number(e.target.value))}
                    className="w-full kid-slider"
                  />
                </div>
              </div>
              <ColorPalette
                selectedColor={color}
                onSelectColor={(c) => {
                  setColor(c);
                  setTool('brush');
                }}
                compact={true}
                showCustomPicker={false}
              />
            </div>
          </section>
        </div>
      </div>

      <Celebration
        show={showCelebration}
        title={celebrationText}
        onClose={() => setShowCelebration(false)}
      />
    </div>
  );
}
