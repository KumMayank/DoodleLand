import { useCallback, useRef, useState } from 'react';

const MAX_HISTORY = 30;

export function useDrawingHistory() {
  const stackRef = useRef([]);
  const indexRef = useRef(-1);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const syncFlags = useCallback(() => {
    setCanUndo(indexRef.current > 0);
    setCanRedo(indexRef.current >= 0 && indexRef.current < stackRef.current.length - 1);
  }, []);

  const reset = useCallback((initialSnapshot) => {
    if (initialSnapshot) {
      stackRef.current = [initialSnapshot];
      indexRef.current = 0;
    } else {
      stackRef.current = [];
      indexRef.current = -1;
    }
    syncFlags();
  }, [syncFlags]);

  const push = useCallback((snapshot) => {
    if (!snapshot) return;
    const nextStack = stackRef.current.slice(0, indexRef.current + 1);
    nextStack.push(snapshot);
    if (nextStack.length > MAX_HISTORY) {
      nextStack.shift();
    }
    stackRef.current = nextStack;
    indexRef.current = nextStack.length - 1;
    syncFlags();
  }, [syncFlags]);

  const undo = useCallback(() => {
    if (indexRef.current <= 0) return null;
    indexRef.current -= 1;
    syncFlags();
    return stackRef.current[indexRef.current];
  }, [syncFlags]);

  const redo = useCallback(() => {
    if (indexRef.current >= stackRef.current.length - 1) return null;
    indexRef.current += 1;
    syncFlags();
    return stackRef.current[indexRef.current];
  }, [syncFlags]);

  return { canUndo, canRedo, push, undo, redo, reset };
}
