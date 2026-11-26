import React from 'react';
import { Undo2, Redo2, Trash2, Save, Download, Maximize2, Minimize2, Printer } from 'lucide-react';

export default function CanvasControls({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onClear,
  onSave,
  onDownload,
  onPrint,
  isFullscreen,
  onToggleFullscreen,
  saving = false,
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onUndo}
        disabled={!canUndo}
        aria-label="Undo"
        title="Undo"
        className="px-3.5 py-2.5 rounded-2xl bg-[#FFF9ED] border-3 border-[#34304B] font-bold text-sm text-[#34304B] flex items-center gap-1.5 btn-cartoon disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
      >
        <Undo2 className="w-4 h-4" />
        <span className="hidden sm:inline">Undo</span>
      </button>

      <button
        type="button"
        onClick={onRedo}
        disabled={!canRedo}
        aria-label="Redo"
        title="Redo"
        className="px-3.5 py-2.5 rounded-2xl bg-[#FFF9ED] border-3 border-[#34304B] font-bold text-sm text-[#34304B] flex items-center gap-1.5 btn-cartoon disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
      >
        <Redo2 className="w-4 h-4" />
        <span className="hidden sm:inline">Redo</span>
      </button>

      {onClear && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear canvas"
          title="Clear Canvas"
          className="px-3.5 py-2.5 rounded-2xl bg-[#FFE4EE] border-3 border-[#34304B] font-bold text-sm text-[#34304B] flex items-center gap-1.5 btn-cartoon cursor-pointer"
        >
          <Trash2 className="w-4 h-4 text-[#FF4D6D]" />
          <span className="hidden sm:inline">Clear</span>
        </button>
      )}

      {onSave && (
        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          aria-label="Save artwork"
          className="px-4 py-2.5 rounded-2xl bg-[#71E6B5] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] flex items-center gap-1.5 btn-cartoon cursor-pointer disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save'}</span>
        </button>
      )}

      {onDownload && (
        <button
          type="button"
          onClick={onDownload}
          aria-label="Download PNG"
          title="Download PNG"
          className="px-3.5 py-2.5 rounded-2xl bg-[#60C9FF] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] flex items-center gap-1.5 btn-cartoon cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span className="hidden md:inline">PNG</span>
        </button>
      )}

      {onPrint && (
        <button
          type="button"
          onClick={onPrint}
          aria-label="Print artwork"
          title="Print Artwork"
          className="px-3.5 py-2.5 rounded-2xl bg-[#FFD84D] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] flex items-center gap-1.5 btn-cartoon cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span className="hidden md:inline">Print</span>
        </button>
      )}

      {onToggleFullscreen && (
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          className="p-2.5 rounded-2xl bg-[#F3EEFF] border-3 border-[#34304B] text-[#34304B] btn-cartoon cursor-pointer"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      )}
    </div>
  );
}
