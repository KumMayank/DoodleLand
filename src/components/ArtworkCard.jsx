import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, Download, Printer, Trash2, Calendar } from 'lucide-react';
import { downloadDataUrl, printDataUrl } from '../utils/canvasExport';
import { soundFX } from '../utils/sound';

export default function ArtworkCard({ artwork, onDelete, compact = false }) {
  const navigate = useNavigate();

  const formattedDate = artwork.updatedAt
    ? new Date(artwork.updatedAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Today';

  const handleOpen = () => {
    soundFX.splash();
    navigate(`/draw?artId=${encodeURIComponent(artwork.id)}`);
  };

  return (
    <div className="bg-white rounded-[28px] border-4 border-[#34304B] p-4 flex flex-col justify-between card-cartoon">
      <div>
        <div
          onClick={handleOpen}
          className="relative aspect-[16/11] w-full rounded-2xl border-3 border-[#34304B] overflow-hidden bg-[#FFF9ED] cursor-pointer group"
        >
          <img
            src={artwork.dataUrl}
            alt={artwork.title || 'Saved DoodleLand artwork'}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-[#34304B]/0 group-hover:bg-[#34304B]/10 transition-colors" />
        </div>

        <h3 className="mt-3 font-display font-bold text-lg text-[#34304B] truncate">
          {artwork.title || 'My Magical Artwork'}
        </h3>
        <p className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-[#6E678C]">
          <Calendar className="w-3.5 h-3.5" />
          {formattedDate}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleOpen}
          className="flex-1 min-w-[120px] py-2.5 px-3 rounded-xl bg-[#FFD84D] border-2 border-[#34304B] font-display font-bold text-sm text-[#34304B] flex items-center justify-center gap-1.5 btn-cartoon cursor-pointer"
        >
          <Pencil className="w-4 h-4" />
          Continue Drawing
        </button>

        {!compact && (
          <>
            <button
              type="button"
              onClick={() => {
                soundFX.pop();
                downloadDataUrl(artwork.dataUrl, artwork.title || 'doodleland-art');
              }}
              aria-label={`Download ${artwork.title}`}
              title="Download PNG"
              className="p-2.5 rounded-xl bg-[#60C9FF] border-2 border-[#34304B] text-[#34304B] btn-cartoon cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.pop();
                printDataUrl(artwork.dataUrl, artwork.title);
              }}
              aria-label={`Print ${artwork.title}`}
              title="Print Artwork"
              className="p-2.5 rounded-xl bg-[#71E6B5] border-2 border-[#34304B] text-[#34304B] btn-cartoon cursor-pointer"
            >
              <Printer className="w-4 h-4" />
            </button>
            {onDelete && (
              <button
                type="button"
                onClick={() => {
                  soundFX.undo();
                  onDelete(artwork.id);
                }}
                aria-label={`Delete ${artwork.title}`}
                title="Delete Artwork"
                className="p-2.5 rounded-xl bg-[#FF75B5] border-2 border-[#34304B] text-[#34304B] btn-cartoon cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
