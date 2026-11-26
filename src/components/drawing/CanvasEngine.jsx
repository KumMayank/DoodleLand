import React, { useCallback, useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import { drawBrushSegment, drawShape } from './BrushEngine';
import { floodFillCanvas } from './FloodFill';
import { useDrawingHistory } from '../../hooks/useDrawingHistory';
import { drawImageOntoCanvas, loadImage, svgStringToCanvas } from '../../utils/imageUtils';
import { soundFX } from '../../utils/sound';

const SHAPE_TOOLS = new Set(['line', 'rectangle', 'circle']);

const CanvasEngine = forwardRef(function CanvasEngine(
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
    className = '',
  },
  ref
) {
  const mainCanvasRef = useRef(null);
  const previewCanvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const startPointRef = useRef(null);
  const lastPointRef = useRef(null);
  const brushStateRef = useRef({ hue: 0 });
  const bgColorRef = useRef(backgroundColor);

  const history = useDrawingHistory();

  useEffect(() => {
    if (onHistoryChange) {
      onHistoryChange({ canUndo: history.canUndo, canRedo: history.canRedo });
    }
  }, [history.canUndo, history.canRedo, onHistoryChange]);

  const getMainCtx = useCallback(() => {
    const c = mainCanvasRef.current;
    return c ? c.getContext('2d', { willReadFrequently: true }) : null;
  }, []);

  const getPreviewCtx = useCallback(() => {
    const c = previewCanvasRef.current;
    return c ? c.getContext('2d') : null;
  }, []);

  const commitHistory = useCallback(() => {
    const ctx = getMainCtx();
    if (!ctx) return;
    history.push(ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height));
  }, [getMainCtx, history]);

  const initCanvas = useCallback(
    (bg = '#FFFFFF') => {
      bgColorRef.current = bg;
      const ctx = getMainCtx();
      if (!ctx) return;
      ctx.save();
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
      history.reset(ctx.getImageData(0, 0, width, height));
    },
    [getMainCtx, height, history, width]
  );

  useEffect(() => {
    const main = mainCanvasRef.current;
    const prev = previewCanvasRef.current;
    if (!main || !prev) return;
    main.width = width;
    main.height = height;
    prev.width = width;
    prev.height = height;
    initCanvas(backgroundColor);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height]);

  useImperativeHandle(
    ref,
    () => ({
      undo() {
        const snap = history.undo();
        const ctx = getMainCtx();
        if (snap && ctx) {
          ctx.putImageData(snap, 0, 0);
          soundFX.undo();
          return true;
        }
        return false;
      },
      redo() {
        const snap = history.redo();
        const ctx = getMainCtx();
        if (snap && ctx) {
          ctx.putImageData(snap, 0, 0);
          soundFX.redo();
          return true;
        }
        return false;
      },
      clear(bg = bgColorRef.current) {
        bgColorRef.current = bg;
        const ctx = getMainCtx();
        if (!ctx) return;
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);
        commitHistory();
        soundFX.splash();
      },
      setBackground(bg) {
        bgColorRef.current = bg;
        const ctx = getMainCtx();
        if (!ctx) return;
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);
        commitHistory();
      },
      async loadDataUrl(dataUrl) {
        const canvas = mainCanvasRef.current;
        if (!canvas || !dataUrl) return;
        await drawImageOntoCanvas(canvas, dataUrl, { clearFirst: true, fillBg: '#FFFFFF' });
        const ctx = getMainCtx();
        if (ctx) {
          history.reset(ctx.getImageData(0, 0, width, height));
        }
      },
      async loadSvgString(svgString) {
        const canvas = mainCanvasRef.current;
        if (!canvas || !svgString) return;
        await svgStringToCanvas(canvas, svgString, { fillBg: '#FFFFFF' });
        const ctx = getMainCtx();
        if (ctx) {
          history.reset(ctx.getImageData(0, 0, width, height));
        }
      },
      async exportCompositePng(stickers = []) {
        const main = mainCanvasRef.current;
        if (!main) return '';
        const out = document.createElement('canvas');
        out.width = main.width;
        out.height = main.height;
        const oCtx = out.getContext('2d');
        if (!oCtx) return main.toDataURL('image/png');
        oCtx.fillStyle = '#FFFFFF';
        oCtx.fillRect(0, 0, out.width, out.height);
        oCtx.drawImage(main, 0, 0);

        // Bake interactive stickers onto exported PNG
        if (stickers && stickers.length > 0) {
          const rect = main.getBoundingClientRect();
          const scaleFactor = rect.width > 0 ? out.width / rect.width : 1;
          for (const st of stickers) {
            try {
              const svgUrl = `data:image/svg+xml;utf8,${encodeURIComponent(st.svg)}`;
              const img = await loadImage(svgUrl);
              const px = (st.x / 100) * out.width;
              const py = (st.y / 100) * out.height;
              const sizePx = st.size * scaleFactor;
              oCtx.save();
              oCtx.translate(px, py);
              oCtx.rotate((st.rotation * Math.PI) / 180);
              oCtx.drawImage(img, -sizePx / 2, -sizePx / 2, sizePx, sizePx);
              oCtx.restore();
            } catch {
              // skip broken sticker
            }
          }
        }
        return out.toDataURL('image/png');
      },
      getCanvas() {
        return mainCanvasRef.current;
      },
    }),
    [commitHistory, getMainCtx, height, history, width]
  );

  const getCanvasPoint = (e) => {
    const canvas = mainCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    const canvas = mainCanvasRef.current;
    if (canvas && canvas.setPointerCapture) {
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }

    const pt = getCanvasPoint(e);
    const ctx = getMainCtx();
    if (!ctx) return;

    if (tool === 'fill') {
      const changed = floodFillCanvas(ctx, pt.x, pt.y, color, {
        tolerance: protectDarkLinesOnFill ? 48 : 34,
        protectDarkLines: protectDarkLinesOnFill,
      });
      if (changed) {
        soundFX.splash();
        commitHistory();
        if (onStrokeEnd) onStrokeEnd();
      }
      return;
    }

    isDrawingRef.current = true;
    startPointRef.current = pt;
    lastPointRef.current = pt;

    if (!SHAPE_TOOLS.has(tool)) {
      const effectiveColor = tool === 'eraser' ? bgColorRef.current : color;
      drawBrushSegment(
        ctx,
        pt,
        { x: pt.x + 0.1, y: pt.y + 0.1 },
        { tool: tool === 'eraser' ? 'brush' : tool, color: effectiveColor, size: brushSize, opacity },
        brushStateRef.current
      );
    }
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    const pt = getCanvasPoint(e);

    if (SHAPE_TOOLS.has(tool)) {
      const pCtx = getPreviewCtx();
      if (!pCtx) return;
      pCtx.clearRect(0, 0, width, height);
      drawShape(pCtx, tool, startPointRef.current, pt, {
        color,
        size: brushSize,
        opacity,
      });
      return;
    }

    const ctx = getMainCtx();
    if (!ctx || !lastPointRef.current) return;
    const effectiveColor = tool === 'eraser' ? bgColorRef.current : color;
    drawBrushSegment(
      ctx,
      lastPointRef.current,
      pt,
      { tool: tool === 'eraser' ? 'brush' : tool, color: effectiveColor, size: brushSize, opacity },
      brushStateRef.current
    );
    lastPointRef.current = pt;
  };

  const finishStroke = (e) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;

    const pt = getCanvasPoint(e);
    if (SHAPE_TOOLS.has(tool) && startPointRef.current) {
      const pCtx = getPreviewCtx();
      if (pCtx) pCtx.clearRect(0, 0, width, height);
      const ctx = getMainCtx();
      if (ctx) {
        drawShape(ctx, tool, startPointRef.current, pt, {
          color,
          size: brushSize,
          opacity,
        });
      }
    }

    commitHistory();
    if (onStrokeEnd) onStrokeEnd();
    startPointRef.current = null;
    lastPointRef.current = null;
  };

  return (
    <div className={`relative w-full overflow-hidden rounded-[24px] bg-white ${className}`}>
      <canvas
        ref={mainCanvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        className="block w-full h-auto canvas-touch-none cursor-crosshair"
        style={{ aspectRatio: `${width} / ${height}` }}
      />
      <canvas
        ref={previewCanvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full"
      />
    </div>
  );
});

export default CanvasEngine;
