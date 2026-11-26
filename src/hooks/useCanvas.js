import { useCallback, useEffect, useRef } from 'react';
import { useDrawingHistory } from './useDrawingHistory';

export function useCanvas({ width = 1000, height = 650, backgroundColor = '#FFFFFF' } = {}) {
  const canvasRef = useRef(null);
  const history = useDrawingHistory();

  const getContext = useCallback(() => {
    const canvas = canvasRef.current;
    return canvas ? canvas.getContext('2d', { willReadFrequently: true }) : null;
  }, []);

  const captureSnapshot = useCallback(() => {
    const ctx = getContext();
    if (!ctx) return null;
    return ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
  }, [getContext]);

  const commitHistory = useCallback(() => {
    const snap = captureSnapshot();
    if (snap) history.push(snap);
  }, [captureSnapshot, history]);

  const clearCanvas = useCallback(
    (bg = backgroundColor, recordHistory = true) => {
      const ctx = getContext();
      if (!ctx) return;
      ctx.save();
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.restore();
      if (recordHistory) {
        commitHistory();
      }
    },
    [backgroundColor, commitHistory, getContext]
  );

  const undo = useCallback(() => {
    const snap = history.undo();
    const ctx = getContext();
    if (snap && ctx) {
      ctx.putImageData(snap, 0, 0);
      return true;
    }
    return false;
  }, [getContext, history]);

  const redo = useCallback(() => {
    const snap = history.redo();
    const ctx = getContext();
    if (snap && ctx) {
      ctx.putImageData(snap, 0, 0);
      return true;
    }
    return false;
  }, [getContext, history]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, width, height);
    history.reset(ctx.getImageData(0, 0, width, height));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height]);

  return {
    canvasRef,
    getContext,
    captureSnapshot,
    commitHistory,
    clearCanvas,
    undo,
    redo,
    canUndo: history.canUndo,
    canRedo: history.canRedo,
    resetHistory: history.reset,
  };
}
