import React from 'react';
import {
  Pencil,
  Paintbrush,
  Highlighter,
  PenTool,
  Sparkles,
  Rainbow,
  Zap,
  Droplets,
  Eraser,
  Minus,
  Square,
  Circle,
  PaintBucket,
} from 'lucide-react';
import { soundFX } from '../utils/sound';

export const DRAWING_TOOLS = [
  { id: 'pencil', label: 'Pencil', icon: Pencil, color: '#FFD84D' },
  { id: 'brush', label: 'Brush', icon: Paintbrush, color: '#FF75B5' },
  { id: 'marker', label: 'Marker', icon: Highlighter, color: '#FF9857' },
  { id: 'crayon', label: 'Crayon', icon: PenTool, color: '#71E6B5' },
  { id: 'spray', label: 'Spray', icon: Sparkles, color: '#60C9FF' },
  { id: 'rainbow', label: 'Rainbow', icon: Rainbow, color: '#FF75B5' },
  { id: 'neon', label: 'Neon', icon: Zap, color: '#8457FF' },
  { id: 'watercolor', label: 'Water', icon: Droplets, color: '#60C9FF' },
  { id: 'eraser', label: 'Eraser', icon: Eraser, color: '#F3F0FA' },
  { id: 'line', label: 'Line', icon: Minus, color: '#FFD84D' },
  { id: 'rectangle', label: 'Square', icon: Square, color: '#71E6B5' },
  { id: 'circle', label: 'Circle', icon: Circle, color: '#FF9857' },
  { id: 'fill', label: 'Fill', icon: PaintBucket, color: '#8457FF' },
];

export default function BrushToolbar({ activeTool, onSelectTool, tools = DRAWING_TOOLS }) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-2 gap-2">
      {tools.map((tool) => {
        const Icon = tool.icon;
        const isActive = activeTool === tool.id;
        return (
          <button
            key={tool.id}
            type="button"
            onClick={() => {
              soundFX.pop();
              onSelectTool(tool.id);
            }}
            aria-label={`${tool.label} tool`}
            aria-pressed={isActive}
            style={{ backgroundColor: isActive ? tool.color : '#FFF9ED' }}
            className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-2xl border-3 border-[#34304B] font-bold text-xs transition-all cursor-pointer ${
              isActive
                ? 'shadow-[0_4px_0_#34304B] -translate-y-0.5 text-[#34304B] ring-3 ring-[#FFD84D]'
                : 'hover:bg-[#FFF2D6] text-[#34304B]'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="truncate max-w-full">{tool.label}</span>
          </button>
        );
      })}
    </div>
  );
}
