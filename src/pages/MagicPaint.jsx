import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles, Undo2, Trash2, Save, Download } from 'lucide-react';
import ColorPalette from '../components/ColorPalette';
import Celebration from '../components/Celebration';
import { useDrawingHistory } from '../hooks/useDrawingHistory';
import { saveArtwork } from '../utils/storage';
import { downloadDataUrl } from '../utils/canvasExport';
import { soundFX } from '../utils/sound';

const MAGIC_BRUSHES = [
  { id: 'rainbow', label: 'Rainbow Trail', icon: '🌈', bg: '#FFF0F7' },
  { id: 'stars', label: 'Star Sparkles', icon: '⭐', bg: '#FFF9DF' },
  { id: 'bubbles', label: 'Bubble Brush', icon: '🫧', bg: '#ECF9FF' },
  { id: 'fireworks', label: 'Firework Brush', icon: '🎆', bg: '#F3EEFF' },
  { id: 'hearts', label: 'Heart Brush', icon: '💖', bg: '#FFE8F2' },
  { id: 'flowers', label: 'Flower Brush', icon: '🌸', bg: '#EAFFF6' },
  { id: 'glitter', label: 'Glitter Brush', icon: '✨', bg: '#FFF6E5' },
  { id: 'galaxy', label: 'Galaxy Brush', icon: '🪐', bg: '#EDE8FF' },
  { id: 'confetti', label: 'Confetti Brush', icon: '🎉', bg: '#FFF2E2' },
];

const THEMES = [
  { id: 'midnight', label: 'Starry Night', bg: '#1D183B', accent: '#362D68' },
  { id: 'galaxy', label: 'Deep Galaxy', bg: '#111633', accent: '#2D1E5F' },
  { id: 'sky', label: 'Sunny Sky', bg: '#E3F6FF', accent: '#FFFFFF' },
  { id: 'pastel', label: 'Cotton Candy', bg: '#FFF0F8', accent: '#F8E8FF' },
  { id: 'white', label: 'White Paper', bg: '#FFFFFF', accent: '#FFFFFF' },
];

const CONFETTI_COLORS = ['#FF75B5', '#FFD84D', '#71E6B5', '#60C9FF', '#8457FF', '#FF9857'];

function drawStar(ctx, x, y, r, color, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a1 = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const a2 = a1 + Math.PI / 5;
    ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
    ctx.lineTo(Math.cos(a2) * (r * 0.45), Math.sin(a2) * (r * 0.45));
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHeart(ctx, x, y, r, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, r * 0.35);
  ctx.bezierCurveTo(-r, -r * 0.4, -r * 0.5, -r * 1.1, 0, -r * 0.45);
  ctx.bezierCurveTo(r * 0.5, -r * 1.1, r, -r * 0.4, 0, r * 0.35);
  ctx.fill();
  ctx.restore();
}

function drawFlower(ctx, x, y, r, petalColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = petalColor;
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#FFD84D';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export default function MagicPaint() {
  const artCanvasRef = useRef(null);
  const fxCanvasRef = useRef(null);
  const particlesRef = useRef([]);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef(null);
  const hueRef = useRef(0);

  const [brush, setBrush] = useState('rainbow');
  const [theme, setTheme] = useState(THEMES[0]);
  const [color, setColor] = useState('#FF75B5');
  const [brushSize, setBrushSize] = useState(20);
  const [saving, setSaving] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const history = useDrawingHistory();

  const paintThemeBackground = useCallback((ctx, t) => {
    const w = ctx.canvas.width;
    const h = ctx.canvas.height;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, t.bg);
    grad.addColorStop(1, t.accent);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    if (t.id === 'midnight' || t.id === 'galaxy') {
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      for (let i = 0; i < 45; i++) {
        const sx = ((i * 197) % w);
        const sy = ((i * 113) % h);
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 3) + 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, []);

  // Initialize canvases
  useEffect(() => {
    const art = artCanvasRef.current;
    const fx = fxCanvasRef.current;
    if (!art || !fx) return;
    art.width = 1200;
    art.height = 760;
    fx.width = 1200;
    fx.height = 760;
    const ctx = art.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    paintThemeBackground(ctx, theme);
    history.reset(ctx.getImageData(0, 0, art.width, art.height));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Animated FX overlay loop (never pollutes saved artCanvas!)
  useEffect(() => {
    let rafId;
    const renderLoop = () => {
      const fx = fxCanvasRef.current;
      if (fx) {
        const ctx = fx.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, fx.width, fx.height);
          const list = particlesRef.current;
          for (let i = list.length - 1; i >= 0; i--) {
            const p = list[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.025;
            if (p.kind === 'bubble') p.vy -= 0.04;
            if (p.kind === 'firework') {
              p.vx *= 0.96;
              p.vy *= 0.96;
            }
            if (p.life <= 0) {
              list.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life);
            if (p.kind === 'bubble') {
              ctx.strokeStyle = p.color;
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx.stroke();
            } else {
              drawStar(ctx, p.x, p.y, p.size, p.color, p.life * 4);
            }
            ctx.restore();
          }
        }
      }
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const spawnFx = (x, y, kind, pColor) => {
    if (particlesRef.current.length > 140) return;
    const count = kind === 'firework' ? 8 : 2;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = kind === 'firework' ? 2 + Math.random() * 4.5 : 0.6 + Math.random() * 1.6;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: kind === 'bubble' ? -1.5 - Math.random() * 1.5 : Math.sin(angle) * speed,
        size: 4 + Math.random() * 7,
        color: pColor,
        life: 1,
        kind,
      });
    }
  };

  const getPt = (e) => {
    const c = artCanvasRef.current;
    const rect = c.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * c.width,
      y: ((e.clientY - rect.top) / rect.height) * c.height,
    };
  };

  const stampMagic = (from, to) => {
    const ctx = artCanvasRef.current?.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    hueRef.current = (hueRef.current + 6) % 360;
    const rainbowColor = `hsl(${hueRef.current}, 95%, 60%)`;

    if (brush === 'rainbow') {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = rainbowColor;
      ctx.shadowColor = rainbowColor;
      ctx.shadowBlur = 12;
      ctx.lineWidth = brushSize;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      ctx.restore();
      spawnFx(to.x, to.y, 'sparkle', rainbowColor);
    } else if (brush === 'stars') {
      const r = Math.max(8, brushSize * 0.7);
      const starCol = Math.random() > 0.4 ? '#FFD84D' : color;
      drawStar(ctx, to.x + (Math.random() - 0.5) * 18, to.y + (Math.random() - 0.5) * 18, r, starCol, Math.random() * Math.PI);
      spawnFx(to.x, to.y, 'sparkle', '#FFD84D');
    } else if (brush === 'bubbles') {
      const r = 6 + Math.random() * brushSize * 0.9;
      const bx = to.x + (Math.random() - 0.5) * 24;
      const by = to.y + (Math.random() - 0.5) * 24;
      ctx.save();
      ctx.strokeStyle = '#60C9FF';
      ctx.fillStyle = 'rgba(96, 201, 255, 0.22)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(bx - r * 0.3, by - r * 0.3, Math.max(2, r * 0.18), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      spawnFx(bx, by, 'bubble', '#60C9FF');
    } else if (brush === 'fireworks') {
      const fwCol = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      const rays = 10;
      const maxR = brushSize * 1.4;
      ctx.save();
      ctx.strokeStyle = fwCol;
      ctx.lineWidth = 2.5;
      for (let i = 0; i < rays; i++) {
        const a = (i * Math.PI * 2) / rays + Math.random() * 0.2;
        ctx.beginPath();
        ctx.moveTo(to.x, to.y);
        ctx.lineTo(to.x + Math.cos(a) * maxR, to.y + Math.sin(a) * maxR);
        ctx.stroke();
      }
      ctx.restore();
      spawnFx(to.x, to.y, 'firework', fwCol);
    } else if (brush === 'hearts') {
      drawHeart(ctx, to.x, to.y, Math.max(10, brushSize * 0.75), color);
      spawnFx(to.x, to.y, 'sparkle', '#FF75B5');
    } else if (brush === 'flowers') {
      const fCol = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      drawFlower(ctx, to.x, to.y, Math.max(10, brushSize * 0.7), fCol);
      spawnFx(to.x, to.y, 'sparkle', fCol);
    } else if (brush === 'glitter') {
      for (let i = 0; i < 8; i++) {
        const gx = to.x + (Math.random() - 0.5) * brushSize * 2.2;
        const gy = to.y + (Math.random() - 0.5) * brushSize * 2.2;
        const gCol = Math.random() > 0.3 ? color : '#FFD84D';
        drawStar(ctx, gx, gy, 3 + Math.random() * 5, gCol, Math.random() * 3);
      }
      spawnFx(to.x, to.y, 'sparkle', '#FFD84D');
    } else if (brush === 'galaxy') {
      ctx.save();
      const g = ctx.createRadialGradient(to.x, to.y, 2, to.x, to.y, brushSize * 1.5);
      g.addColorStop(0, 'rgba(132, 87, 255, 0.45)');
      g.addColorStop(0.5, 'rgba(96, 201, 255, 0.25)');
      g.addColorStop(1, 'rgba(255, 117, 181, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(to.x, to.y, brushSize * 1.5, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, to.x + (Math.random() - 0.5) * 26, to.y + (Math.random() - 0.5) * 26, 4, '#FFFFFF');
      ctx.restore();
      spawnFx(to.x, to.y, 'sparkle', '#8457FF');
    } else if (brush === 'confetti') {
      for (let i = 0; i < 6; i++) {
        const cx = to.x + (Math.random() - 0.5) * brushSize * 2;
        const cy = to.y + (Math.random() - 0.5) * brushSize * 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.random() * Math.PI);
        ctx.fillStyle = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
        ctx.fillRect(-5, -3, 10, 6);
        ctx.restore();
      }
      spawnFx(to.x, to.y, 'sparkle', rainbowColor);
    }
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    artCanvasRef.current?.setPointerCapture?.(e.pointerId);
    const pt = getPt(e);
    isDrawingRef.current = true;
    lastPtRef.current = pt;
    soundFX.sparkle();
    stampMagic(pt, pt);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || !lastPtRef.current) return;
    e.preventDefault();
    const pt = getPt(e);
    if (Math.hypot(pt.x - lastPtRef.current.x, pt.y - lastPtRef.current.y) >= (brush === 'rainbow' ? 2 : 14)) {
      stampMagic(lastPtRef.current, pt);
      lastPtRef.current = pt;
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPtRef.current = null;
    const ctx = artCanvasRef.current?.getContext('2d', { willReadFrequently: true });
    if (ctx) {
      history.push(ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height));
    }
  };

  const handleThemeChange = (t) => {
    soundFX.splash();
    setTheme(t);
    const ctx = artCanvasRef.current?.getContext('2d', { willReadFrequently: true });
    if (ctx) {
      paintThemeBackground(ctx, t);
      history.push(ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height));
    }
  };

  const handleUndo = () => {
    const snap = history.undo();
    const ctx = artCanvasRef.current?.getContext('2d', { willReadFrequently: true });
    if (snap && ctx) {
      soundFX.undo();
      ctx.putImageData(snap, 0, 0);
    }
  };

  const handleClear = () => {
    const ctx = artCanvasRef.current?.getContext('2d', { willReadFrequently: true });
    if (ctx) {
      soundFX.splash();
      paintThemeBackground(ctx, theme);
      history.push(ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height));
    }
  };

  const handleSave = async () => {
    const art = artCanvasRef.current;
    if (!art || saving) return;
    setSaving(true);
    try {
      const dataUrl = art.toDataURL('image/png');
      await saveArtwork({
        title: 'Magic Sparkle Painting',
        dataUrl,
        mode: 'magic-paint',
      });
      setShowCelebration(true);
    } finally {
      setSaving(false);
    }
  };

  const handleExport = () => {
    const art = artCanvasRef.current;
    if (!art) return;
    soundFX.splash();
    downloadDataUrl(art.toDataURL('image/png'), 'doodleland-magic-painting');
  };

  return (
    <div className="min-h-screen bg-playful-dots px-3 sm:px-6 py-6">
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Top Bar */}
        <div className="bg-gradient-to-r from-[#8457FF] via-[#FF75B5] to-[#60C9FF] border-4 border-[#34304B] rounded-[32px] p-5 text-white shadow-[0_8px_0_rgba(52,48,75,0.16)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD84D] text-[#34304B] border-2 border-[#34304B] font-display font-bold text-xs mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              ANIMATED MAGIC STUDIO
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl">MAGIC PAINTING</h1>
            <p className="text-sm sm:text-base font-bold text-white/95">
              Paint with animated sparkles, floating bubbles, fireworks, and galaxy trails!
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={!history.canUndo}
              className="px-4 py-2.5 rounded-2xl bg-white text-[#34304B] border-3 border-[#34304B] font-display font-bold text-sm flex items-center gap-1.5 btn-cartoon disabled:opacity-40 cursor-pointer"
            >
              <Undo2 className="w-4 h-4" />
              Undo
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="px-4 py-2.5 rounded-2xl bg-[#FFE4EE] text-[#34304B] border-3 border-[#34304B] font-display font-bold text-sm flex items-center gap-1.5 btn-cartoon cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Clear
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="px-5 py-2.5 rounded-2xl bg-[#71E6B5] text-[#34304B] border-3 border-[#34304B] font-display font-bold text-sm flex items-center gap-1.5 btn-cartoon cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="px-4 py-2.5 rounded-2xl bg-[#FFD84D] text-[#34304B] border-3 border-[#34304B] font-display font-bold text-sm flex items-center gap-1.5 btn-cartoon cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Save PNG
            </button>
          </div>
        </div>

        {/* Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Magic Brushes */}
          <aside className="lg:col-span-3 bg-white border-4 border-[#34304B] rounded-[30px] p-4 shadow-[0_8px_0_rgba(52,48,75,0.12)] space-y-4">
            <div>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-[#6E678C] mb-2.5">
                Magic Brushes
              </h2>
              <div className="grid grid-cols-3 lg:grid-cols-2 gap-2">
                {MAGIC_BRUSHES.map((b) => {
                  const active = brush === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        soundFX.pop();
                        setBrush(b.id);
                      }}
                      style={{ backgroundColor: active ? '#FFD84D' : b.bg }}
                      className={`p-2.5 rounded-2xl border-3 border-[#34304B] flex flex-col items-center text-center gap-1 cursor-pointer transition-all ${
                        active ? 'shadow-[0_4px_0_#34304B] -translate-y-0.5 ring-3 ring-[#8457FF]' : 'hover:scale-102'
                      }`}
                    >
                      <span className="text-2xl">{b.icon}</span>
                      <span className="font-display font-bold text-xs text-[#34304B] leading-tight">
                        {b.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Magic Size</span>
                <span>{brushSize}px</span>
              </div>
              <input
                type="range"
                min="8"
                max="44"
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-full kid-slider"
              />
            </div>

            <div>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-[#6E678C] mb-2">
                Color Picker
              </h2>
              <ColorPalette selectedColor={color} onSelectColor={setColor} showCustomPicker={false} />
            </div>

            <div>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-[#6E678C] mb-2">
                Background Theme
              </h2>
              <div className="flex flex-wrap gap-2">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleThemeChange(t)}
                    className={`px-3 py-1.5 rounded-full border-2 border-[#34304B] text-xs font-bold cursor-pointer ${
                      theme.id === t.id ? 'bg-[#8457FF] text-white' : 'bg-[#FFF9ED] text-[#34304B]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Dual Canvas Stage */}
          <main className="lg:col-span-9">
            <div className="p-2 sm:p-3 rounded-[32px] bg-rainbow-border border-4 border-[#34304B] shadow-[0_10px_0_rgba(52,48,75,0.18)]">
              <div className="relative rounded-[24px] overflow-hidden border-3 border-[#34304B]">
                <canvas
                  ref={artCanvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="block w-full h-auto canvas-touch-none cursor-crosshair"
                  style={{ aspectRatio: '1200 / 760' }}
                />
                <canvas
                  ref={fxCanvasRef}
                  className="pointer-events-none absolute inset-0 w-full h-full"
                />
              </div>
            </div>
          </main>
        </div>
      </div>

      <Celebration show={showCelebration} onClose={() => setShowCelebration(false)} />
    </div>
  );
}
