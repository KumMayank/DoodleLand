// Fast scanline flood-fill algorithm for HTML5 Canvas
// Used by Drawing Studio's Fill Bucket and the Coloring Book.

import { hexToRgb } from './BrushEngine.js';

export function floodFillCanvas(ctx, startX, startY, fillHex, options = {}) {
  const { tolerance = 38, protectDarkLines = false } = options;
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;

  const x0 = Math.floor(startX);
  const y0 = Math.floor(startY);
  if (x0 < 0 || x0 >= width || y0 < 0 || y0 >= height) return false;

  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const startIdx = (y0 * width + x0) * 4;

  const targetR = data[startIdx];
  const targetG = data[startIdx + 1];
  const targetB = data[startIdx + 2];
  const targetA = data[startIdx + 3];

  // If coloring book mode protects dark outlines, avoid filling dark outline strokes directly
  if (protectDarkLines && targetR < 75 && targetG < 75 && targetB < 75 && targetA > 180) {
    return false;
  }

  const { r: fillR, g: fillG, b: fillB } = hexToRgb(fillHex);
  const fillA = 255;

  // Already the same color
  if (
    Math.abs(targetR - fillR) <= 4 &&
    Math.abs(targetG - fillG) <= 4 &&
    Math.abs(targetB - fillB) <= 4 &&
    Math.abs(targetA - fillA) <= 4
  ) {
    return false;
  }

  const tolSq = tolerance * tolerance * 3;
  const visited = new Uint8Array(width * height);

  const matchesTarget = (pixelPos) => {
    const idx = pixelPos * 4;
    const dr = data[idx] - targetR;
    const dg = data[idx + 1] - targetG;
    const db = data[idx + 2] - targetB;
    const da = data[idx + 3] - targetA;
    if (protectDarkLines && data[idx] < 70 && data[idx + 1] < 70 && data[idx + 2] < 70 && data[idx + 3] > 180) {
      return false;
    }
    return dr * dr + dg * dg + db * db + da * da <= tolSq;
  };

  const colorPixel = (pixelPos) => {
    const idx = pixelPos * 4;
    data[idx] = fillR;
    data[idx + 1] = fillG;
    data[idx + 2] = fillB;
    data[idx + 3] = fillA;
  };

  const stack = [x0, y0];

  while (stack.length > 0) {
    const y = stack.pop();
    const x = stack.pop();
    let currX = x;
    let pos = y * width + currX;

    if (visited[pos] || !matchesTarget(pos)) continue;

    // Move left as far as possible
    while (currX > 0 && !visited[pos - 1] && matchesTarget(pos - 1)) {
      currX--;
      pos--;
    }

    let spanAbove = false;
    let spanBelow = false;

    // Scan right
    while (currX < width && !visited[pos] && matchesTarget(pos)) {
      visited[pos] = 1;
      colorPixel(pos);

      if (y > 0) {
        const upPos = pos - width;
        const upMatch = !visited[upPos] && matchesTarget(upPos);
        if (!spanAbove && upMatch) {
          stack.push(currX, y - 1);
          spanAbove = true;
        } else if (spanAbove && !upMatch) {
          spanAbove = false;
        }
      }

      if (y < height - 1) {
        const downPos = pos + width;
        const downMatch = !visited[downPos] && matchesTarget(downPos);
        if (!spanBelow && downMatch) {
          stack.push(currX, y + 1);
          spanBelow = true;
        } else if (spanBelow && !downMatch) {
          spanBelow = false;
        }
      }

      currX++;
      pos++;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return true;
}
