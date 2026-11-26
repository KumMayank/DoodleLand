// Utilities for exporting canvases to PNG and printing cleanly.

export function downloadDataUrl(dataUrl, filename = 'doodleland-masterpiece.png') {
  if (!dataUrl) return;
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename.endsWith('.png') ? filename : `${filename}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportCanvasToDataUrl(canvas, backgroundColor = '#FFFFFF') {
  if (!canvas) return '';
  const out = document.createElement('canvas');
  out.width = canvas.width;
  out.height = canvas.height;
  const ctx = out.getContext('2d');
  if (!ctx) return canvas.toDataURL('image/png');

  if (backgroundColor) {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, out.width, out.height);
  }
  ctx.drawImage(canvas, 0, 0);
  return out.toDataURL('image/png');
}

export function printDataUrl(dataUrl, title = 'My DoodleLand Masterpiece') {
  if (!dataUrl) return;
  const printWindow = window.open('', '_blank', 'width=900,height=700');
  if (!printWindow) {
    window.print();
    return;
  }

  const safeTitle = String(title).replace(/[<>]/g, '');
  printWindow.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>${safeTitle} - DoodleLand</title>
        <style>
          body {
            margin: 0;
            padding: 24px;
            font-family: 'Nunito', Arial, sans-serif;
            text-align: center;
            background: #fff;
            color: #34304B;
          }
          h1 {
            margin: 0 0 16px;
            font-size: 24px;
          }
          img {
            max-width: 100%;
            max-height: 82vh;
            border: 4px solid #34304B;
            border-radius: 16px;
          }
          p {
            margin-top: 12px;
            font-size: 13px;
            color: #6b6588;
          }
        </style>
      </head>
      <body>
        <h1>${safeTitle}</h1>
        <img src="${dataUrl}" alt="${safeTitle}" />
        <p>Created in DoodleLand – Imagine It. Draw It. Color It. Make It Magical!</p>
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.focus();
              window.print();
            }, 250);
          };
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}
