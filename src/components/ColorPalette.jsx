import React from 'react';
import { Palette } from 'lucide-react';
import { soundFX } from '../utils/sound';

export const DOODLE_COLORS = [
  { name: 'Red', hex: '#FF4D6D' },
  { name: 'Orange', hex: '#FF9857' },
  { name: 'Yellow', hex: '#FFD84D' },
  { name: 'Green', hex: '#71E6B5' },
  { name: 'Blue', hex: '#60C9FF' },
  { name: 'Purple', hex: '#8457FF' },
  { name: 'Pink', hex: '#FF75B5' },
  { name: 'Brown', hex: '#8B5E3C' },
  { name: 'Black', hex: '#34304B' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Lime', hex: '#A7F432' },
  { name: 'Teal', hex: '#14B8A6' },
];

export default function ColorPalette({
  selectedColor,
  onSelectColor,
  compact = false,
  showCustomPicker = true,
}) {
  return (
    <div className="space-y-3">
      {/* Selected Color Preview */}
      {!compact && (
        <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#FFF9ED] border-3 border-[#34304B]">
          <div
            style={{ backgroundColor: selectedColor }}
            className="w-10 h-10 rounded-xl border-3 border-[#34304B] shrink-0 shadow-inner"
            aria-label={`Selected color ${selectedColor}`}
          />
          <div className="min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#6E678C]">Active Color</p>
            <p className="font-display font-bold text-sm text-[#34304B] truncate">
              {DOODLE_COLORS.find((c) => c.hex.toLowerCase() === selectedColor.toLowerCase())?.name || selectedColor}
            </p>
          </div>
        </div>
      )}

      {/* Color Swatches */}
      <div className={`grid ${compact ? 'grid-cols-6 sm:grid-cols-12' : 'grid-cols-4 sm:grid-cols-3'} gap-2`}>
        {DOODLE_COLORS.map((swatch) => {
          const active = selectedColor.toLowerCase() === swatch.hex.toLowerCase();
          return (
            <button
              key={swatch.name}
              type="button"
              onClick={() => {
                soundFX.colorPick();
                onSelectColor(swatch.hex);
              }}
              title={swatch.name}
              aria-label={`Pick ${swatch.name} color`}
              aria-pressed={active}
              style={{ backgroundColor: swatch.hex }}
              className={`h-11 sm:h-11 w-full rounded-2xl border-3 transition-transform cursor-pointer focus:outline-none ${
                active
                  ? 'border-[#34304B] scale-110 ring-4 ring-[#FFD84D] shadow-[0_4px_0_#34304B]'
                  : 'border-[#34304B]/70 hover:scale-105'
              }`}
            />
          );
        })}
      </div>

      {/* Custom Color Picker */}
      {showCustomPicker && (
        <label className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-[#F3EEFF] border-3 border-[#34304B] cursor-pointer hover:bg-[#EAE0FF] transition-colors">
          <span className="flex items-center gap-2 font-display font-bold text-sm text-[#34304B]">
            <Palette className="w-4 h-4 text-[#8457FF]" />
            Custom Color
          </span>
          <input
            type="color"
            value={selectedColor}
            onChange={(e) => {
              soundFX.colorPick();
              onSelectColor(e.target.value);
            }}
            aria-label="Choose custom color"
            className="w-9 h-9 rounded-xl border-2 border-[#34304B] cursor-pointer bg-transparent p-0"
          />
        </label>
      )}
    </div>
  );
}
