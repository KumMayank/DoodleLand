import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Images, Plus, Sparkles, ShieldCheck } from 'lucide-react';
import ArtworkCard from '../components/ArtworkCard';
import { useLocalArtwork } from '../hooks/useLocalArtwork';
import { soundFX } from '../utils/sound';

export default function MyArt() {
  const { artworks, loading, error, remove } = useLocalArtwork({ seedSamples: true });
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  return (
    <div className="min-h-screen bg-playful-dots px-3 sm:px-6 py-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border-4 border-[#34304B] rounded-[36px] p-6 sm:p-8 shadow-[0_10px_0_rgba(52,48,75,0.12)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#71E6B5] border-2 border-[#34304B] font-display font-bold text-xs uppercase text-[#34304B] mb-2">
              <Images className="w-3.5 h-3.5" />
              Personal Art Gallery
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#34304B]">
              MY ART GALLERY
            </h1>
            <p className="mt-1 text-base font-bold text-[#5A5478]">
              All your masterpieces are saved privately right here on your device!
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6E678C]">
              <ShieldCheck className="w-4 h-4 text-[#71E6B5]" />
              Stored locally in your browser — never uploaded anywhere.
            </p>
          </div>

          <Link
            to="/draw"
            onClick={() => soundFX.splash()}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-3xl bg-[#8457FF] text-white border-4 border-[#34304B] font-display font-bold text-lg btn-cartoon shrink-0"
          >
            <Plus className="w-5 h-5 text-[#FFD84D]" />
            Create New Artwork
          </Link>
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-[#FFE4EE] border-3 border-[#34304B] font-bold text-sm text-[#34304B]">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-72 rounded-[28px] bg-white/70 border-4 border-[#34304B]/20 animate-pulse"
              />
            ))}
          </div>
        ) : artworks.length === 0 ? (
          <div className="bg-white border-4 border-[#34304B] rounded-[36px] p-10 text-center max-w-xl mx-auto shadow-[0_10px_0_rgba(52,48,75,0.12)]">
            <Sparkles className="w-14 h-14 text-[#FF75B5] mx-auto mb-3" />
            <h2 className="font-display font-bold text-2xl text-[#34304B]">
              Your Art Gallery is Ready!
            </h2>
            <p className="mt-2 text-base font-bold text-[#5A5478]">
              Draw a picture, color a dinosaur, or create a sticker scene and tap Save to see it here!
            </p>
            <Link
              to="/draw"
              className="mt-5 inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#FFD84D] border-3 border-[#34304B] font-display font-bold text-base text-[#34304B] btn-cartoon"
            >
              Start Drawing Now!
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {artworks.map((art) => (
              <ArtworkCard
                key={art.id}
                artwork={art}
                onDelete={(id) => setConfirmDeleteId(id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete confirmation */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#34304B]/50 backdrop-blur-sm">
          <div className="max-w-sm w-full bg-white border-4 border-[#34304B] rounded-[32px] p-6 text-center shadow-[0_12px_0_rgba(52,48,75,0.22)]">
            <h3 className="font-display font-bold text-2xl text-[#34304B]">Delete Artwork?</h3>
            <p className="mt-2 text-sm font-bold text-[#5A5478]">
              Are you sure you want to remove this drawing from your gallery?
            </p>
            <div className="mt-5 flex gap-3 justify-center">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="px-5 py-2.5 rounded-2xl bg-[#F3F0FA] border-3 border-[#34304B] font-bold text-sm cursor-pointer"
              >
                Keep It
              </button>
              <button
                type="button"
                onClick={async () => {
                  await remove(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
                className="px-5 py-2.5 rounded-2xl bg-[#FF75B5] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] btn-cartoon cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
