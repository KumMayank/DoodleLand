import React, { useRef } from 'react';
import { Copy, RotateCw, Trash2, Maximize2 } from 'lucide-react';
import { soundFX } from '../../utils/sound';

// Interactive Sticker Overlay Layer supporting Drag, Resize, Rotate, Duplicate, Delete
export default function StickerLayer({
  stickers,
  selectedId,
  onSelect,
  onUpdate,
  onDelete,
  onDuplicate,
  containerRef,
}) {
  const dragStateRef = useRef(null);

  const startDrag = (e, sticker, mode) => {
    e.stopPropagation();
    e.preventDefault();
    onSelect(sticker.id);

    const container = containerRef?.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();

    dragStateRef.current = {
      id: sticker.id,
      mode,
      startX: e.clientX,
      startY: e.clientY,
      origX: sticker.x,
      origY: sticker.y,
      origSize: sticker.size,
      origRotation: sticker.rotation,
      rect,
    };

    const handleMove = (moveEvent) => {
      const ds = dragStateRef.current;
      if (!ds) return;
      const dxPct = ((moveEvent.clientX - ds.startX) / ds.rect.width) * 100;
      const dyPct = ((moveEvent.clientY - ds.startY) / ds.rect.height) * 100;

      if (ds.mode === 'move') {
        onUpdate(ds.id, {
          x: Math.max(4, Math.min(96, ds.origX + dxPct)),
          y: Math.max(4, Math.min(96, ds.origY + dyPct)),
        });
      } else if (ds.mode === 'resize') {
        const delta = (moveEvent.clientX - ds.startX) + (moveEvent.clientY - ds.startY);
        onUpdate(ds.id, {
          size: Math.max(44, Math.min(260, ds.origSize + delta * 0.65)),
        });
      } else if (ds.mode === 'rotate') {
        const centerX = ds.rect.left + (ds.origX / 100) * ds.rect.width;
        const centerY = ds.rect.top + (ds.origY / 100) * ds.rect.height;
        const angle = Math.atan2(moveEvent.clientY - centerY, moveEvent.clientX - centerX) * (180 / Math.PI) + 90;
        onUpdate(ds.id, { rotation: Math.round(angle) });
      }
    };

    const handleUp = () => {
      dragStateRef.current = null;
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      onPointerDown={() => onSelect(null)}
    >
      {stickers.map((s) => {
        const isSelected = s.id === selectedId;
        const svgUrl = `data:image/svg+xml;utf8,${encodeURIComponent(s.svg)}`;

        return (
          <div
            key={s.id}
            onPointerDown={(e) => startDrag(e, s, 'move')}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              transform: `translate(-50%, -50%) rotate(${s.rotation}deg)`,
            }}
            className={`absolute pointer-events-auto cursor-grab active:cursor-grabbing select-none touch-none ${
              isSelected ? 'ring-3 ring-[#8457FF] ring-dashed rounded-2xl bg-white/15' : ''
            }`}
          >
            <img
              src={svgUrl}
              alt={s.name}
              draggable={false}
              className="w-full h-full object-contain pointer-events-none drop-shadow-md"
            />

            {isSelected && (
              <>
                {/* Top action bar */}
                <div
                  onPointerDown={(e) => e.stopPropagation()}
                  className="absolute -top-11 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white border-2 border-[#34304B] rounded-full px-2 py-1 shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.pop();
                      onDuplicate(s.id);
                    }}
                    title="Duplicate sticker"
                    aria-label="Duplicate sticker"
                    className="p-1 rounded-full bg-[#60C9FF] hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#34304B]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.undo();
                      onDelete(s.id);
                    }}
                    title="Delete sticker"
                    aria-label="Delete sticker"
                    className="p-1 rounded-full bg-[#FF75B5] hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-[#34304B]" />
                  </button>
                </div>

                {/* Rotate handle */}
                <button
                  type="button"
                  onPointerDown={(e) => startDrag(e, s, 'rotate')}
                  title="Drag to rotate"
                  aria-label="Rotate sticker"
                  className="absolute -bottom-3 -left-3 w-7 h-7 rounded-full bg-[#FFD84D] border-2 border-[#34304B] flex items-center justify-center shadow cursor-ew-resize"
                >
                  <RotateCw className="w-3.5 h-3.5 text-[#34304B]" />
                </button>

                {/* Resize handle */}
                <button
                  type="button"
                  onPointerDown={(e) => startDrag(e, s, 'resize')}
                  title="Drag to resize"
                  aria-label="Resize sticker"
                  className="absolute -bottom-3 -right-3 w-7 h-7 rounded-full bg-[#71E6B5] border-2 border-[#34304B] flex items-center justify-center shadow cursor-nwse-resize"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#34304B]" />
                </button>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
