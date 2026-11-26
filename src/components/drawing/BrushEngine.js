// Real HTML5 Canvas Brush Engine for DoodleLand
// Supports: pencil, brush, marker, crayon, spray, rainbow, neon, watercolor, eraser

export function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return { r: 52, g: 48, b: 75 };
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function drawBrushSegment(ctx, from, to, options, state) {
  const {
    tool = 'brush',
    color = '#8457FF',
    size = 14,
    opacity = 1,
  } = options;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const dist = Math.hypot(to.x - from.x, to.y - from.y);
  const steps = Math.max(1, Math.ceil(dist / 2));

  switch (tool) {
    case 'pencil': {
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1.5, size * 0.25);
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      break;
    }

    case 'brush': {
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = color;
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      break;
    }

    case 'marker': {
      ctx.globalAlpha = Math.min(1, opacity * 0.88);
      ctx.strokeStyle = color;
      ctx.lineWidth = size * 1.35;
      ctx.lineCap = 'square';
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      break;
    }

    case 'crayon': {
      const { r, g, b } = hexToRgb(color);
      const radius = Math.max(3, size * 0.65);
      const grains = Math.max(8, Math.floor(size * 1.4));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const cx = from.x + (to.x - from.x) * t;
        const cy = from.y + (to.y - from.y) * t;
        for (let gIdx = 0; gIdx < grains; gIdx++) {
          const angle = Math.random() * Math.PI * 2;
          const rad = Math.random() * radius;
          const gx = cx + Math.cos(angle) * rad;
          const gy = cy + Math.sin(angle) * rad;
          const dotSize = 1 + Math.random() * Math.max(1.5, size * 0.14);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.25 + Math.random() * 0.55) * opacity})`;
          ctx.fillRect(gx, gy, dotSize, dotSize);
        }
      }
      break;
    }

    case 'spray': {
      const { r, g, b } = hexToRgb(color);
      const radius = Math.max(8, size * 1.5);
      const density = Math.max(18, Math.floor(size * 2.2));
      for (let i = 0; i <= steps; i += 2) {
        const t = i / steps;
        const cx = from.x + (to.x - from.x) * t;
        const cy = from.y + (to.y - from.y) * t;
        for (let d = 0; d < density; d++) {
          const angle = Math.random() * Math.PI * 2;
          const rDist = Math.random() * Math.random() * radius;
          const sx = cx + Math.cos(angle) * rDist;
          const sy = cy + Math.sin(angle) * rDist;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.35 + Math.random() * 0.45) * opacity})`;
          ctx.fillRect(sx, sy, 1.8, 1.8);
        }
      }
      break;
    }

    case 'rainbow': {
      state.hue = ((state.hue ?? 0) + Math.max(2, dist * 0.7)) % 360;
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = `hsl(${state.hue}, 92%, 58%)`;
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      break;
    }

    case 'neon': {
      ctx.globalAlpha = opacity;
      ctx.shadowColor = color;
      ctx.shadowBlur = Math.max(12, size * 1.25);
      ctx.strokeStyle = color;
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();

      // Bright glowing inner core
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#FFFFFF';
      ctx.globalAlpha = opacity * 0.75;
      ctx.lineWidth = Math.max(2, size * 0.36);
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      break;
    }

    case 'watercolor': {
      const { r, g, b } = hexToRgb(color);
      const radius = Math.max(6, size * 0.9);
      const stepStride = Math.max(1, Math.floor(radius * 0.3));
      for (let i = 0; i <= steps; i += stepStride) {
        const t = i / steps;
        const cx = from.x + (to.x - from.x) * t;
        const cy = from.y + (to.y - from.y) * t;
        const grad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.14 * opacity})`);
        grad.addColorStop(0.6, `rgba(${r}, ${g}, ${b}, ${0.08 * opacity})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'eraser': {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = size * 1.4;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      break;
    }

    default: {
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = color;
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    }
  }

  ctx.restore();
}

export function drawShape(ctx, shapeType, start, end, options) {
  const { color = '#8457FF', size = 8, opacity = 1, fillShape = false } = options;
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.6);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (shapeType === 'line') {
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  } else if (shapeType === 'rectangle') {
    const x = Math.min(start.x, end.x);
    const y = Math.min(start.y, end.y);
    const w = Math.abs(end.x - start.x);
    const h = Math.abs(end.y - start.y);
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    if (fillShape) ctx.fill();
    ctx.stroke();
  } else if (shapeType === 'circle') {
    const cx = (start.x + end.x) / 2;
    const cy = (start.y + end.y) / 2;
    const rx = Math.abs(end.x - start.x) / 2;
    const ry = Math.abs(end.y - start.y) / 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
    if (fillShape) ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}
