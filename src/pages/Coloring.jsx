import React, { useEffect, useRef, useState } from 'react';
import { PaintBucket, Paintbrush, Eraser, RotateCcw } from 'lucide-react';
import DrawingCanvas from '../components/DrawingCanvas';
import ColorPalette from '../components/ColorPalette';
import CanvasControls from '../components/drawing/CanvasControls';
import Celebration from '../components/Celebration';
import { COLORING_CATEGORIES, COLORING_PAGES } from '../data/coloringPages';
import { saveArtwork } from '../utils/storage';
import { downloadDataUrl, printDataUrl } from '../utils/canvasExport';
import { soundFX } from '../utils/sound';

export default function Coloring() {
  const engineRef = useRef(null);
  const containerRef = useRef(null);

  const [category, setCategory] = useState('All');
  const [selectedPage, setSelectedPage] = useState(COLORING_PAGES[0]);
  const [tool, setTool] = useState('fill'); // 'fill' | 'crayon' | 'brush' | 'eraser'
  const [color, setColor] = useState('#FF75B5');
  const [brushSize, setBrushSize] = useState(16);
  const [historyState, setHistoryState] = useState({ canUndo: false, canRedo: false });
  const [saving, setSaving] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const filteredPages =
    category === 'All'
      ? COLORING_PAGES
      : COLORING_PAGES.filter((p) => p.category === category);

  useEffect(() => {
    if (engineRef.current && selectedPage) {
      engineRef.current.loadSvgString(selectedPage.svg);
    }
  }, [selectedPage]);

  const handleSelectPage = (page) => {
    soundFX.pop();
    setSelectedPage(page);
  };

  const handleResetTemplate = () => {
    soundFX.splash();
    if (engineRef.current && selectedPage) {
      engineRef.current.loadSvgString(selectedPage.svg);
    }
  };

  const handleSave = async () => {
    if (!engineRef.current || saving) return;
    setSaving(true);
    try {
      const dataUrl = await engineRef.current.exportCompositePng([]);
      await saveArtwork({
        title: `Colored ${selectedPage.title}`,
        dataUrl,
        mode: 'coloring',
      });
      setShowCelebration(true);
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = async () => {
    if (!engineRef.current) return;
    soundFX.splash();
    const dataUrl = await engineRef.current.exportCompositePng([]);
    downloadDataUrl(dataUrl, `doodleland-${selectedPage.id}`);
  };

  const handlePrint = async () => {
    if (!engineRef.current) return;
    soundFX.pop();
    const dataUrl = await engineRef.current.exportCompositePng([]);
    printDataUrl(dataUrl, selectedPage.title);
  };

  return (
    <div className="min-h-screen bg-playful-dots px-3 sm:px-6 py-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Banner */}
        <div className="bg-white border-4 border-[#34304B] rounded-[32px] p-5 sm:p-6 shadow-[0_8px_0_rgba(52,48,75,0.12)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FF9857] border-2 border-[#34304B] font-display font-bold text-xs uppercase text-[#34304B] mb-2">
              29 Coloring Templates
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#34304B]">
              DIGITAL COLORING BOOK
            </h1>
            <p className="mt-1 text-base font-bold text-[#5A5478]">
              Pick any picture below, choose a color, and tap inside any shape to fill it magically!
            </p>
          </div>

          <CanvasControls
            canUndo={historyState.canUndo}
            canRedo={historyState.canRedo}
            onUndo={() => engineRef.current?.undo()}
            onRedo={() => engineRef.current?.redo()}
            onSave={handleSave}
            onDownload={handleDownload}
            onPrint={handlePrint}
            saving={saving}
          />
        </div>

        {/* Main Coloring Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Controls */}
          <aside className="lg:col-span-3 bg-white border-4 border-[#34304B] rounded-[30px] p-4 shadow-[0_8px_0_rgba(52,48,75,0.12)] space-y-5">
            <div>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-[#6E678C] mb-2.5">
                Coloring Tools
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'fill', label: 'Paint Bucket', icon: PaintBucket, bg: '#8457FF', text: 'text-white' },
                  { id: 'crayon', label: 'Crayon', icon: Paintbrush, bg: '#71E6B5', text: 'text-[#34304B]' },
                  { id: 'brush', label: 'Brush', icon: Paintbrush, bg: '#FFD84D', text: 'text-[#34304B]' },
                  { id: 'eraser', label: 'Eraser', icon: Eraser, bg: '#FFE4EE', text: 'text-[#34304B]' },
                ].map((t) => {
                  const Icon = t.icon;
                  const active = tool === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        soundFX.pop();
                        setTool(t.id);
                      }}
                      style={{ backgroundColor: active ? t.bg : '#FFF9ED' }}
                      className={`py-3 px-2.5 rounded-2xl border-3 border-[#34304B] font-display font-bold text-xs flex flex-col items-center gap-1 cursor-pointer transition-all ${
                        active ? `shadow-[0_4px_0_#34304B] ring-3 ring-[#FFD84D] ${t.text}` : 'text-[#34304B]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {tool !== 'fill' && (
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Brush Size</span>
                  <span>{brushSize}px</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="42"
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="w-full kid-slider"
                />
              </div>
            )}

            <div>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-[#6E678C] mb-2.5">
                Pick a Color
              </h2>
              <ColorPalette selectedColor={color} onSelectColor={setColor} />
            </div>

            <button
              type="button"
              onClick={handleResetTemplate}
              className="w-full py-3 rounded-2xl bg-[#FFF2D6] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] flex items-center justify-center gap-2 btn-cartoon cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Coloring Page
            </button>
          </aside>

          {/* Center Coloring Canvas */}
          <main className="lg:col-span-9 space-y-3">
            <div className="flex items-center justify-between px-2">
              <h2 className="font-display font-bold text-2xl text-[#34304B]">
                Now Coloring: <span className="text-[#8457FF]">{selectedPage.title}</span>
              </h2>
              <span className="px-3 py-1 rounded-full bg-[#FFD84D] border-2 border-[#34304B] text-xs font-extrabold">
                {selectedPage.category}
              </span>
            </div>

            <DrawingCanvas
              ref={engineRef}
              containerRef={containerRef}
              width={800}
              height={560}
              tool={tool}
              color={color}
              brushSize={brushSize}
              protectDarkLinesOnFill={true}
              onHistoryChange={setHistoryState}
            />
          </main>
        </div>

        {/* Category Tabs & Coloring Page Thumbnails */}
        <section className="bg-white border-4 border-[#34304B] rounded-[34px] p-5 sm:p-6 shadow-[0_8px_0_rgba(52,48,75,0.12)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <h2 className="font-display font-bold text-2xl text-[#34304B]">
              Choose a Coloring Page
            </h2>
            <div className="flex flex-wrap gap-2">
              {COLORING_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    soundFX.pop();
                    setCategory(cat);
                  }}
                  className={`px-4 py-2 rounded-full border-3 border-[#34304B] font-display font-bold text-sm cursor-pointer transition-all ${
                    category === cat
                      ? 'bg-[#8457FF] text-white shadow-[0_3px_0_#34304B]'
                      : 'bg-[#FFF9ED] text-[#34304B] hover:bg-[#FFF2D6]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredPages.map((page) => {
              const active = selectedPage.id === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handleSelectPage(page)}
                  className={`group rounded-2xl border-3 p-2.5 bg-[#FFF9ED] text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#8457FF] ring-4 ring-[#FFD84D] bg-white -translate-y-1'
                      : 'border-[#34304B] hover:-translate-y-1 hover:bg-white'
                  }`}
                >
                  <div className="aspect-[10/7] rounded-xl border-2 border-[#34304B]/40 overflow-hidden bg-white">
                    <img
                      src={`data:image/svg+xml;utf8,${encodeURIComponent(page.svg)}`}
                      alt={page.title}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="mt-2 font-display font-bold text-sm text-[#34304B] truncate">
                    {page.title}
                  </p>
                  <p className="text-[11px] font-bold text-[#6E678C]">{page.category}</p>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <Celebration show={showCelebration} onClose={() => setShowCelebration(false)} />
    </div>
  );
}
