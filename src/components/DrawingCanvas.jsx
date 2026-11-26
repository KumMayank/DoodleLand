import React, { forwardRef } from 'react';
import CanvasEngine from './drawing/CanvasEngine';
import StickerLayer from './drawing/StickerLayer';

// Reusable framed Drawing Canvas combining CanvasEngine + optional StickerLayer
const DrawingCanvas = forwardRef(function DrawingCanvas(
  {
    width = 1200,
    height = 780,
    tool = 'brush',
    color = '#8457FF',
    brushSize = 14,
    opacity = 1,
    backgroundColor = '#FFFFFF',
    protectDarkLinesOnFill = false,
    onHistoryChange,
    onStrokeEnd,
    stickers = [],
    selectedStickerId = null,
    onSelectSticker,
    onUpdateSticker,
    onDeleteSticker,
    onDuplicateSticker,
    containerRef,
    overlay = null,
  },
  ref
) {
  return (
    <div className="p-2 sm:p-3 rounded-[32px] bg-rainbow-border border-4 border-[#34304B] shadow-[0_10px_0_rgba(52,48,75,0.18)]">
      <div
        ref={containerRef}
        className="relative rounded-[24px] overflow-hidden bg-white border-3 border-[#34304B]"
      >
        <CanvasEngine
          ref={ref}
          width={width}
          height={height}
          tool={tool}
          color={color}
          brushSize={brushSize}
          opacity={opacity}
          backgroundColor={backgroundColor}
          protectDarkLinesOnFill={protectDarkLinesOnFill}
          onHistoryChange={onHistoryChange}
          onStrokeEnd={onStrokeEnd}
        />

        {overlay}

        {stickers && stickers.length > 0 && (
          <StickerLayer
            stickers={stickers}
            selectedId={selectedStickerId}
            onSelect={onSelectSticker || (() => {})}
            onUpdate={onUpdateSticker || (() => {})}
            onDelete={onDeleteSticker || (() => {})}
            onDuplicate={onDuplicateSticker || (() => {})}
            containerRef={containerRef}
          />
        )}
      </div>
    </div>
  );
});

export default DrawingCanvas;
