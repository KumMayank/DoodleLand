import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Save, Download, Trash2, Sparkles } from 'lucide-react';
import DrawingCanvas from '../components/DrawingCanvas';
import Celebration from '../components/Celebration';
import { STICKER_CATEGORIES, STICKERS } from '../data/stickers';
import { saveArtwork } from '../utils/storage';
import { downloadDataUrl } from '../utils/canvasExport';
import { soundFX } from '../utils/sound';

const SCENES = [
  {
    id: 'meadow',
    label: 'Sunny Meadow',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#BCEBFF"/>
      <circle cx="1020" cy="140" r="85" fill="#FFD84D"/>
      <path d="M0 530 Q320 450 650 520 Q950 580 1200 490 L1200 780 L0 780 Z" fill="#71E6B5"/>
      <ellipse cx="260" cy="170" rx="100" ry="48" fill="#FFFFFF"/>
      <ellipse cx="340" cy="155" rx="85" ry="52" fill="#FFFFFF"/>
      <ellipse cx="660" cy="140" rx="90" ry="42" fill="#FFFFFF"/>
    </svg>`,
  },
  {
    id: 'space',
    label: 'Outer Space',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#1F1942"/>
      <circle cx="220" cy="190" r="75" fill="#FF75B5"/>
      <circle cx="960" cy="590" r="110" fill="#60C9FF"/>
      <circle cx="150" cy="520" r="6" fill="#FFD84D"/><circle cx="420" cy="130" r="5" fill="#FFFFFF"/>
      <circle cx="760" cy="210" r="7" fill="#FFD84D"/><circle cx="1040" cy="160" r="6" fill="#71E6B5"/>
      <circle cx="580" cy="480" r="5" fill="#FFFFFF"/><circle cx="840" cy="360" r="4" fill="#FFD84D"/>
    </svg>`,
  },
  {
    id: 'ocean',
    label: 'Ocean Beach',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 780">
      <rect width="1200" height="420" fill="#A6E6FF"/>
      <rect y="420" width="1200" height="220" fill="#37B5FF"/>
      <path d="M0 610 Q400 570 800 620 Q1050 650 1200 600 L1200 780 L0 780 Z" fill="#FFE394"/>
      <circle cx="180" cy="130" r="68" fill="#FFD84D"/>
    </svg>`,
  },
  {
    id: 'rainbow',
    label: 'Rainbow Sky',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#FFF4FA"/>
      <path d="M120 720 A480 480 0 0 1 1080 720" fill="none" stroke="#FF75B5" stroke-width="48"/>
      <path d="M168 720 A432 432 0 0 1 1032 720" fill="none" stroke="#FFD84D" stroke-width="48"/>
      <path d="M216 720 A384 384 0 0 1 984 720" fill="none" stroke="#71E6B5" stroke-width="48"/>
      <path d="M264 720 A336 336 0 0 1 936 720" fill="none" stroke="#60C9FF" stroke-width="48"/>
    </svg>`,
  },
  {
    id: 'blank',
    label: 'White Paper',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 780"><rect width="1200" height="780" fill="#FFFFFF"/></svg>`,
  },
];

export default function StickerWorld() {
  const engineRef = useRef(null);
  const containerRef = useRef(null);

  const [category, setCategory] = useState('all');
  const [scene, setScene] = useState(SCENES[0]);
  const [stickers, setStickers] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const filteredStickers =
    category === 'all' ? STICKERS : STICKERS.filter((s) => s.category === category);

  useEffect(() => {
    engineRef.current?.loadSvgString(scene.svg);
  }, [scene]);

  const addSticker = useCallback((template) => {
    soundFX.sparkle();
    const item = {
      id: `sw_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: template.name,
      svg: template.svg,
      x: 35 + Math.random() * 30,
      y: 35 + Math.random() * 30,
      size: 112,
      rotation: 0,
    };
    setStickers((prev) => [...prev, item]);
    setSelectedId(item.id);
  }, []);

  const updateSticker = useCallback((id, patch) => {
    setStickers((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }, []);

  const deleteSticker = useCallback((id) => {
    setStickers((prev) => prev.filter((s) => s.id !== id));
    setSelectedId((curr) => (curr === id ? null : curr));
  }, []);

  const duplicateSticker = useCallback((id) => {
    setStickers((prev) => {
      const target = prev.find((s) => s.id === id);
      if (!target) return prev;
      const copy = {
        ...target,
        id: `sw_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        x: Math.min(90, target.x + 6),
        y: Math.min(90, target.y + 6),
      };
      setSelectedId(copy.id);
      return [...prev, copy];
    });
  }, []);

  const handleSave = async () => {
    if (!engineRef.current || saving) return;
    setSaving(true);
    try {
      const dataUrl = await engineRef.current.exportCompositePng(stickers);
      await saveArtwork({
        title: `Sticker World (${scene.label})`,
        dataUrl,
        mode: 'stickers',
      });
      setShowCelebration(true);
    } finally {
      setSaving(false);
    }
  };

  const handleExport = async () => {
    if (!engineRef.current) return;
    soundFX.splash();
    const dataUrl = await engineRef.current.exportCompositePng(stickers);
    downloadDataUrl(dataUrl, 'doodleland-sticker-world');
  };

  return (
    <div className="min-h-screen bg-playful-dots px-3 sm:px-6 py-6">
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Header */}
        <div className="bg-white border-4 border-[#34304B] rounded-[32px] p-5 shadow-[0_8px_0_rgba(52,48,75,0.12)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#71E6B5] border-2 border-[#34304B] font-display font-bold text-xs uppercase text-[#34304B] mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Drag, Resize &amp; Spin!
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#34304B]">
              STICKER WORLD
            </h1>
            <p className="text-sm sm:text-base font-bold text-[#5A5478]">
              Pick a fun background scene, tap stickers to drop them in, drag to arrange, and export your creation!
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                soundFX.undo();
                setStickers([]);
                setSelectedId(null);
              }}
              className="px-4 py-2.5 rounded-2xl bg-[#FFE4EE] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] flex items-center gap-1.5 btn-cartoon cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Clear Stickers
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="px-5 py-2.5 rounded-2xl bg-[#71E6B5] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] flex items-center gap-1.5 btn-cartoon cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="px-4 py-2.5 rounded-2xl bg-[#60C9FF] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] flex items-center gap-1.5 btn-cartoon cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Save PNG
            </button>
          </div>
        </div>

        {/* Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Sticker Picker Sidebar */}
          <aside className="lg:col-span-4 bg-white border-4 border-[#34304B] rounded-[30px] p-4 shadow-[0_8px_0_rgba(52,48,75,0.12)] space-y-4">
            <div>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-[#6E678C] mb-2">
                Scene Background
              </h2>
              <div className="flex flex-wrap gap-2">
                {SCENES.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      soundFX.pop();
                      setScene(sc);
                    }}
                    className={`px-3 py-1.5 rounded-full border-2 border-[#34304B] font-bold text-xs cursor-pointer ${
                      scene.id === sc.id ? 'bg-[#FFD84D]' : 'bg-[#FFF9ED]'
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-[#6E678C] mb-2">
                Sticker Categories
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {STICKER_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      soundFX.pop();
                      setCategory(cat.id);
                    }}
                    className={`px-3 py-1 rounded-full border-2 border-[#34304B] font-bold text-xs cursor-pointer ${
                      category === cat.id ? 'bg-[#8457FF] text-white' : 'bg-[#FFF9ED] text-[#34304B]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
              {filteredStickers.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => addSticker(st)}
                  className="p-2.5 rounded-2xl bg-[#FFF9ED] border-3 border-[#34304B] hover:bg-[#FFF0F7] hover:scale-105 transition-all flex flex-col items-center gap-1 cursor-pointer"
                >
                  <img
                    src={`data:image/svg+xml;utf8,${encodeURIComponent(st.svg)}`}
                    alt={st.name}
                    className="w-14 h-14 object-contain"
                  />
                  <span className="font-bold text-[11px] text-[#34304B] truncate max-w-full">
                    {st.name}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          {/* Sticker Stage */}
          <main className="lg:col-span-8 space-y-3">
            <DrawingCanvas
              ref={engineRef}
              containerRef={containerRef}
              width={1200}
              height={780}
              tool="brush"
              color="#FF75B5"
              brushSize={10}
              stickers={stickers}
              selectedStickerId={selectedId}
              onSelectSticker={setSelectedId}
              onUpdateSticker={updateSticker}
              onDeleteSticker={deleteSticker}
              onDuplicateSticker={duplicateSticker}
            />
            <p className="text-center text-sm font-bold text-[#5A5478]">
              💡 Tip: Tap any sticker on the canvas to drag, resize (green handle), rotate (yellow handle), duplicate, or delete it! You can also doodle right on the background!
            </p>
          </main>
        </div>
      </div>

      <Celebration show={showCelebration} onClose={() => setShowCelebration(false)} />
    </div>
  );
}
