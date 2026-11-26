import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Sticker as StickerIcon,
  Shapes,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import DrawingCanvas from '../components/DrawingCanvas';
import BrushToolbar from '../components/BrushToolbar';
import ColorPalette from '../components/ColorPalette';
import CanvasControls from '../components/drawing/CanvasControls';
import Celebration from '../components/Celebration';
import { STICKERS } from '../data/stickers';
import { getArtworkById, saveArtwork } from '../utils/storage';
import { downloadDataUrl, printDataUrl } from '../utils/canvasExport';
import { soundFX } from '../utils/sound';

const BACKGROUNDS = [
  { id: 'white', label: 'White Paper', color: '#FFFFFF' },
  { id: 'cream', label: 'Warm Cream', color: '#FFF6D8' },
  { id: 'sky', label: 'Sky Blue', color: '#E2F5FF' },
  { id: 'mint', label: 'Mint Meadow', color: '#E4FFF2' },
  { id: 'lavender', label: 'Dreamy Lavender', color: '#F1EAFF' },
  { id: 'night', label: 'Space Night', color: '#262142' },
];

const CANVAS_SIZES = [
  { id: 'landscape', label: 'Wide (1200×780)', width: 1200, height: 780 },
  { id: 'square', label: 'Square (960×960)', width: 960, height: 960 },
  { id: 'poster', label: 'Poster (840×1080)', width: 840, height: 1080 },
];

export default function Draw() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const artIdParam = searchParams.get('artId');

  const engineRef = useRef(null);
  const containerRef = useRef(null);
  const studioWrapperRef = useRef(null);

  const [artworkId, setArtworkId] = useState(artIdParam || null);
  const [title, setTitle] = useState('My Magical Drawing');
  const [tool, setTool] = useState('brush');
  const [color, setColor] = useState('#8457FF');
  const [brushSize, setBrushSize] = useState(14);
  const [opacity, setOpacity] = useState(1);
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [canvasDim, setCanvasDim] = useState(CANVAS_SIZES[0]);

  const [historyState, setHistoryState] = useState({ canUndo: false, canRedo: false });
  const [stickers, setStickers] = useState([]);
  const [selectedStickerId, setSelectedStickerId] = useState(null);
  const [bottomDrawer, setBottomDrawer] = useState(null); // 'stickers' | 'shapes' | 'backgrounds' | null
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Load existing artwork if ?artId= is provided
  useEffect(() => {
    if (!artIdParam) return;
    let active = true;
    getArtworkById(artIdParam).then((art) => {
      if (!active || !art) return;
      setArtworkId(art.id);
      setTitle(art.title || 'My Magical Drawing');
      if (engineRef.current && art.dataUrl) {
        engineRef.current.loadDataUrl(art.dataUrl);
      }
    });
    return () => {
      active = false;
    };
  }, [artIdParam]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    soundFX.pop();
    try {
      if (!document.fullscreenElement && studioWrapperRef.current) {
        await studioWrapperRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // fallback: toggle compact fullscreen view via state
      setIsFullscreen((prev) => !prev);
    }
  };

  const handleSave = async () => {
    if (!engineRef.current || saving) return;
    setSaving(true);
    try {
      const dataUrl = await engineRef.current.exportCompositePng(stickers);
      const saved = await saveArtwork({
        id: artworkId || undefined,
        title: title || 'My Magical Drawing',
        dataUrl,
        mode: 'draw',
      });
      setArtworkId(saved.id);
      setShowCelebration(true);
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = async () => {
    if (!engineRef.current) return;
    soundFX.splash();
    const dataUrl = await engineRef.current.exportCompositePng(stickers);
    downloadDataUrl(dataUrl, title || 'doodleland-drawing');
  };

  const handlePrint = async () => {
    if (!engineRef.current) return;
    soundFX.pop();
    const dataUrl = await engineRef.current.exportCompositePng(stickers);
    printDataUrl(dataUrl, title);
  };

  const addSticker = useCallback((stickerTemplate) => {
    soundFX.sparkle();
    const newItem = {
      id: `st_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: stickerTemplate.name,
      svg: stickerTemplate.svg,
      x: 40 + Math.random() * 20,
      y: 40 + Math.random() * 20,
      size: 96,
      rotation: 0,
    };
    setStickers((prev) => [...prev, newItem]);
    setSelectedStickerId(newItem.id);
  }, []);

  const updateSticker = useCallback((id, patch) => {
    setStickers((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }, []);

  const deleteSticker = useCallback((id) => {
    setStickers((prev) => prev.filter((s) => s.id !== id));
    setSelectedStickerId((curr) => (curr === id ? null : curr));
  }, []);

  const duplicateSticker = useCallback((id) => {
    setStickers((prev) => {
      const found = prev.find((s) => s.id === id);
      if (!found) return prev;
      const copy = {
        ...found,
        id: `st_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        x: Math.min(90, found.x + 6),
        y: Math.min(90, found.y + 6),
      };
      setSelectedStickerId(copy.id);
      return [...prev, copy];
    });
  }, []);

  return (
    <div
      ref={studioWrapperRef}
      className={`min-h-screen bg-playful-dots px-2 sm:px-4 lg:px-6 py-4 ${
        isFullscreen ? 'fixed inset-0 z-50 overflow-y-auto bg-[#FFF9ED]' : ''
      }`}
    >
      <div className="max-w-[1560px] mx-auto space-y-3">
        {/* ================= TOP TOOLBAR ================= */}
        <div className="bg-white border-4 border-[#34304B] rounded-3xl px-3 sm:px-5 py-3 shadow-[0_6px_0_rgba(52,48,75,0.14)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => {
                soundFX.pop();
                navigate('/');
              }}
              className="px-3.5 py-2.5 rounded-2xl bg-[#FFF9ED] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] flex items-center gap-1.5 btn-cartoon cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Home
            </button>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              aria-label="Artwork title"
              placeholder="Name your artwork..."
              className="px-4 py-2 rounded-2xl bg-[#FFF9ED] border-3 border-[#34304B] font-display font-bold text-base text-[#34304B] w-48 sm:w-64 focus:outline-none focus:ring-3 focus:ring-[#8457FF]"
            />

            <select
              aria-label="Canvas size"
              value={canvasDim.id}
              onChange={(e) => {
                const chosen = CANVAS_SIZES.find((s) => s.id === e.target.value);
                if (chosen) setCanvasDim(chosen);
              }}
              className="hidden xl:block px-3 py-2.5 rounded-2xl bg-[#F3EEFF] border-3 border-[#34304B] font-bold text-xs text-[#34304B] cursor-pointer"
            >
              {CANVAS_SIZES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>

          <CanvasControls
            canUndo={historyState.canUndo}
            canRedo={historyState.canRedo}
            onUndo={() => engineRef.current?.undo()}
            onRedo={() => engineRef.current?.redo()}
            onClear={() => setShowClearConfirm(true)}
            onSave={handleSave}
            onDownload={handleDownload}
            onPrint={handlePrint}
            isFullscreen={isFullscreen}
            onToggleFullscreen={toggleFullscreen}
            saving={saving}
          />
        </div>

        {/* ================= MAIN WORKSPACE (LEFT TOOLS + CANVAS + RIGHT PALETTE) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
          {/* LEFT TOOL PANEL */}
          <aside className="lg:col-span-2 bg-white border-4 border-[#34304B] rounded-3xl p-3 shadow-[0_6px_0_rgba(52,48,75,0.12)]">
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-[#6E678C] mb-2.5 px-1">
              Tools
            </h2>
            <BrushToolbar activeTool={tool} onSelectTool={setTool} />
          </aside>

          {/* CENTER CANVAS */}
          <main className="lg:col-span-7 xl:col-span-8">
            <DrawingCanvas
              ref={engineRef}
              containerRef={containerRef}
              width={canvasDim.width}
              height={canvasDim.height}
              tool={tool}
              color={color}
              brushSize={brushSize}
              opacity={opacity}
              backgroundColor={bgColor}
              onHistoryChange={setHistoryState}
              stickers={stickers}
              selectedStickerId={selectedStickerId}
              onSelectSticker={setSelectedStickerId}
              onUpdateSticker={updateSticker}
              onDeleteSticker={deleteSticker}
              onDuplicateSticker={duplicateSticker}
            />
          </main>

          {/* RIGHT TOOL PANEL */}
          <aside className="lg:col-span-3 xl:col-span-2 bg-white border-4 border-[#34304B] rounded-3xl p-3.5 shadow-[0_6px_0_rgba(52,48,75,0.12)] space-y-4">
            <div>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-[#6E678C] mb-2.5">
                Colors
              </h2>
              <ColorPalette selectedColor={color} onSelectColor={setColor} />
            </div>

            {/* Brush Size & Opacity */}
            <div className="pt-3 border-t-3 border-[#F0ECF9] space-y-3">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-display font-bold text-sm text-[#34304B]">Brush Size</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#FFD84D] border-2 border-[#34304B] text-xs font-extrabold">
                    {brushSize}px
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="56"
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  aria-label="Brush size"
                  className="w-full kid-slider"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-display font-bold text-sm text-[#34304B]">Opacity</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#60C9FF] border-2 border-[#34304B] text-xs font-extrabold">
                    {Math.round(opacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.15"
                  max="1"
                  step="0.05"
                  value={opacity}
                  onChange={(e) => setOpacity(Number(e.target.value))}
                  aria-label="Brush opacity"
                  className="w-full kid-slider"
                />
              </div>

              {/* Brush Preview */}
              <div className="flex items-center justify-center h-16 rounded-2xl bg-[#FFF9ED] border-3 border-[#34304B]">
                <div
                  style={{
                    width: `${Math.min(46, Math.max(6, brushSize))}px`,
                    height: `${Math.min(46, Math.max(6, brushSize))}px`,
                    backgroundColor: tool === 'eraser' ? '#FFFFFF' : color,
                    opacity,
                    boxShadow: tool === 'neon' ? `0 0 14px ${color}` : undefined,
                  }}
                  className="rounded-full border-2 border-[#34304B] transition-all"
                  aria-label="Brush size preview"
                />
              </div>
            </div>
          </aside>
        </div>

        {/* ================= BOTTOM TOOLBAR & DRAWERS ================= */}
        <div className="bg-white border-4 border-[#34304B] rounded-3xl p-3 shadow-[0_6px_0_rgba(52,48,75,0.14)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundFX.pop();
                  setBottomDrawer((d) => (d === 'stickers' ? null : 'stickers'));
                }}
                className={`px-4 py-2.5 rounded-2xl border-3 border-[#34304B] font-display font-bold text-sm flex items-center gap-2 btn-cartoon cursor-pointer ${
                  bottomDrawer === 'stickers' ? 'bg-[#FFD84D]' : 'bg-[#FFF9ED]'
                }`}
              >
                <StickerIcon className="w-4 h-4 text-[#FF75B5]" />
                Stickers ({stickers.length})
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFX.pop();
                  setBottomDrawer((d) => (d === 'shapes' ? null : 'shapes'));
                }}
                className={`px-4 py-2.5 rounded-2xl border-3 border-[#34304B] font-display font-bold text-sm flex items-center gap-2 btn-cartoon cursor-pointer ${
                  bottomDrawer === 'shapes' ? 'bg-[#60C9FF]' : 'bg-[#FFF9ED]'
                }`}
              >
                <Shapes className="w-4 h-4 text-[#8457FF]" />
                Shapes
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFX.pop();
                  setBottomDrawer((d) => (d === 'backgrounds' ? null : 'backgrounds'));
                }}
                className={`px-4 py-2.5 rounded-2xl border-3 border-[#34304B] font-display font-bold text-sm flex items-center gap-2 btn-cartoon cursor-pointer ${
                  bottomDrawer === 'backgrounds' ? 'bg-[#71E6B5]' : 'bg-[#FFF9ED]'
                }`}
              >
                <ImageIcon className="w-4 h-4 text-[#FF9857]" />
                Backgrounds
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => engineRef.current?.undo()}
                disabled={!historyState.canUndo}
                className="px-4 py-2 rounded-2xl bg-[#FFF9ED] border-2 border-[#34304B] font-bold text-xs disabled:opacity-40 cursor-pointer"
              >
                Undo
              </button>
              <button
                type="button"
                onClick={() => engineRef.current?.redo()}
                disabled={!historyState.canRedo}
                className="px-4 py-2 rounded-2xl bg-[#FFF9ED] border-2 border-[#34304B] font-bold text-xs disabled:opacity-40 cursor-pointer"
              >
                Redo
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-5 py-2 rounded-2xl bg-[#8457FF] text-white border-2 border-[#34304B] font-display font-bold text-xs btn-cartoon cursor-pointer"
              >
                Save Artwork
              </button>
            </div>
          </div>

          {/* Drawer Content */}
          {bottomDrawer === 'stickers' && (
            <div className="mt-3 pt-3 border-t-3 border-[#F0ECF9]">
              <div className="flex items-center justify-between mb-2">
                <p className="font-display font-bold text-sm text-[#34304B]">
                  Tap any sticker to pop it onto your canvas! Drag, resize, or rotate it.
                </p>
                <button
                  type="button"
                  onClick={() => setBottomDrawer(null)}
                  className="p-1 rounded-full hover:bg-[#FFF2D6] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex gap-2.5 overflow-x-auto pb-2">
                {STICKERS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => addSticker(st)}
                    className="shrink-0 w-20 h-20 p-2 rounded-2xl bg-[#FFF9ED] border-3 border-[#34304B] hover:scale-105 transition-transform flex flex-col items-center justify-center cursor-pointer"
                    title={`Add ${st.name} sticker`}
                  >
                    <img
                      src={`data:image/svg+xml;utf8,${encodeURIComponent(st.svg)}`}
                      alt={st.name}
                      className="w-12 h-12 object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {bottomDrawer === 'shapes' && (
            <div className="mt-3 pt-3 border-t-3 border-[#F0ECF9] flex flex-wrap gap-2.5 items-center">
              <span className="font-display font-bold text-sm text-[#34304B] mr-2">Pick a Shape Tool:</span>
              {[
                { id: 'line', label: 'Straight Line' },
                { id: 'rectangle', label: 'Rectangle' },
                { id: 'circle', label: 'Circle / Oval' },
              ].map((sh) => (
                <button
                  key={sh.id}
                  type="button"
                  onClick={() => {
                    soundFX.pop();
                    setTool(sh.id);
                  }}
                  className={`px-4 py-2 rounded-2xl border-3 border-[#34304B] font-bold text-sm cursor-pointer ${
                    tool === sh.id ? 'bg-[#FFD84D]' : 'bg-[#FFF9ED]'
                  }`}
                >
                  {sh.label}
                </button>
              ))}
            </div>
          )}

          {bottomDrawer === 'backgrounds' && (
            <div className="mt-3 pt-3 border-t-3 border-[#F0ECF9] flex flex-wrap gap-2.5 items-center">
              <span className="font-display font-bold text-sm text-[#34304B] mr-2">
                Canvas Paper Color (resets background):
              </span>
              {BACKGROUNDS.map((bg) => (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() => {
                    soundFX.splash();
                    setBgColor(bg.color);
                    engineRef.current?.setBackground(bg.color);
                  }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-2xl border-3 border-[#34304B] bg-white font-bold text-xs cursor-pointer hover:scale-105 transition-transform"
                >
                  <span
                    style={{ backgroundColor: bg.color }}
                    className="w-5 h-5 rounded-full border-2 border-[#34304B]"
                  />
                  {bg.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Clear Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#34304B]/50 backdrop-blur-sm">
          <div className="max-w-sm w-full bg-white border-4 border-[#34304B] rounded-[32px] p-6 text-center shadow-[0_12px_0_rgba(52,48,75,0.22)]">
            <h3 className="font-display font-bold text-2xl text-[#34304B]">Start Fresh?</h3>
            <p className="mt-2 text-sm font-bold text-[#5A5478]">
              This will clear your current drawing canvas and stickers.
            </p>
            <div className="mt-5 flex gap-3 justify-center">
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="px-5 py-2.5 rounded-2xl bg-[#F3F0FA] border-3 border-[#34304B] font-bold text-sm cursor-pointer"
              >
                Keep Drawing
              </button>
              <button
                type="button"
                onClick={() => {
                  engineRef.current?.clear(bgColor);
                  setStickers([]);
                  setSelectedStickerId(null);
                  setShowClearConfirm(false);
                }}
                className="px-5 py-2.5 rounded-2xl bg-[#FF75B5] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] btn-cartoon cursor-pointer"
              >
                Yes, Clear It!
              </button>
            </div>
          </div>
        </div>
      )}

      <Celebration
        show={showCelebration}
        onClose={() => setShowCelebration(false)}
      />
    </div>
  );
}
