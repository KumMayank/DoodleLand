// Image loading and canvas compositing helpers

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

export async function drawImageOntoCanvas(canvas, src, { clearFirst = true, fillBg = '#FFFFFF' } = {}) {
  if (!canvas || !src) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const img = await loadImage(src);
  if (clearFirst) {
    ctx.fillStyle = fillBg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  // Fit preserving aspect ratio centered
  const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
  const drawW = img.width * scale;
  const drawH = img.height * scale;
  const dx = (canvas.width - drawW) / 2;
  const dy = (canvas.height - drawH) / 2;
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

export async function svgStringToCanvas(canvas, svgString, { fillBg = '#FFFFFF' } = {}) {
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  try {
    await drawImageOntoCanvas(canvas, url, { clearFirst: true, fillBg });
  } finally {
    URL.revokeObjectURL(url);
  }
}
