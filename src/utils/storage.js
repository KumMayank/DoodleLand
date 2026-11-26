// Local-only artwork persistence using IndexedDB with graceful localStorage fallback.
// Zero personal data collected; nothing leaves the child's device.

const DB_NAME = 'DoodleLandDB';
const DB_VERSION = 1;
const STORE_NAME = 'artworks';
const FALLBACK_KEY = 'doodleland_artworks_fallback';
const SEEDED_KEY = 'doodleland_samples_seeded_v1';

function openDB() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('updatedAt', 'updatedAt', { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('IndexedDB error'));
    } catch (err) {
      reject(err);
    }
  });
}

function generateSampleArtDataUrl(kind) {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 440;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (kind === 'rainbow') {
    // Sunny sky & rainbow
    ctx.fillStyle = '#E8F7FF';
    ctx.fillRect(0, 0, 640, 320);
    ctx.fillStyle = '#71E6B5';
    ctx.fillRect(0, 310, 640, 130);

    const colors = ['#FF75B5', '#FF9857', '#FFD84D', '#71E6B5', '#60C9FF', '#8457FF'];
    colors.forEach((c, idx) => {
      ctx.beginPath();
      ctx.arc(320, 320, 210 - idx * 20, Math.PI, 0);
      ctx.strokeStyle = c;
      ctx.lineWidth = 20;
      ctx.stroke();
    });

    // Cute sun
    ctx.fillStyle = '#FFD84D';
    ctx.beginPath();
    ctx.arc(105, 90, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#34304B';
    ctx.beginPath();
    ctx.arc(92, 85, 4, 0, Math.PI * 2);
    ctx.arc(118, 85, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(105, 92, 14, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.strokeStyle = '#34304B';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Fluffy clouds
    const drawCloud = (cx, cy) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.arc(cx + 26, cy - 8, 30, 0, Math.PI * 2);
      ctx.arc(cx + 54, cy, 24, 0, Math.PI * 2);
      ctx.fill();
    };
    drawCloud(110, 312);
    drawCloud(450, 312);
  } else if (kind === 'dino') {
    ctx.fillStyle = '#FFF9ED';
    ctx.fillRect(0, 0, 640, 440);
    // Friendly painted dinosaur doodle
    ctx.fillStyle = '#71E6B5';
    ctx.strokeStyle = '#34304B';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(300, 270, 95, 65, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Neck and head
    ctx.beginPath();
    ctx.arc(395, 165, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Spikes
    const spikeColors = ['#FF75B5', '#FFD84D', '#60C9FF', '#FF9857'];
    [[230, 210], [265, 198], [305, 198], [345, 212]].forEach(([sx, sy], i) => {
      ctx.fillStyle = spikeColors[i];
      ctx.beginPath();
      ctx.moveTo(sx - 14, sy + 12);
      ctx.lineTo(sx, sy - 18);
      ctx.lineTo(sx + 14, sy + 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    // Eye & smile
    ctx.fillStyle = '#34304B';
    ctx.beginPath();
    ctx.arc(410, 155, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(405, 172, 16, 0.1 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // Stars around
    ctx.fillStyle = '#FFD84D';
    [[140, 110], [510, 115], [160, 340], [500, 320]].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 12, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    // Space rocket
    ctx.fillStyle = '#2B244D';
    ctx.fillRect(0, 0, 640, 440);
    // Stars
    ctx.fillStyle = '#FFD84D';
    [[80, 70], [160, 140], [520, 90], [480, 260], [120, 320], [550, 350]].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    });
    // Planet
    ctx.fillStyle = '#60C9FF';
    ctx.beginPath();
    ctx.arc(140, 220, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FF75B5';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(140, 220, 72, 18, -0.3, 0, Math.PI * 2);
    ctx.stroke();
    // Rocket body
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(340, 210, 46, 95, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF75B5';
    ctx.beginPath();
    ctx.arc(360, 126, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFD84D';
    ctx.beginPath();
    ctx.arc(342, 195, 20, 0, Math.PI * 2);
    ctx.fill();
    // Flame
    ctx.fillStyle = '#FF9857';
    ctx.beginPath();
    ctx.moveTo(295, 290);
    ctx.lineTo(270, 360);
    ctx.lineTo(328, 308);
    ctx.closePath();
    ctx.fill();
  }

  return canvas.toDataURL('image/png');
}

function getFallbackList() {
  try {
    const raw = localStorage.getItem(FALLBACK_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setFallbackList(list) {
  try {
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(list));
  } catch {
    // storage quota exceeded or disabled
  }
}

export async function getAllArtworks() {
  try {
    const db = await openDB();
    const list = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    return list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  } catch {
    const list = getFallbackList();
    return list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }
}

export async function getArtworkById(id) {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return getFallbackList().find((item) => item.id === id) || null;
  }
}

export async function saveArtwork(artwork) {
  const now = new Date().toISOString();
  const record = {
    id: artwork.id || `art_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title: (artwork.title || 'My Magical Artwork').trim(),
    dataUrl: artwork.dataUrl,
    mode: artwork.mode || 'draw',
    createdAt: artwork.createdAt || now,
    updatedAt: now,
  };

  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    return record;
  } catch {
    const list = getFallbackList().filter((item) => item.id !== record.id);
    list.unshift(record);
    setFallbackList(list.slice(0, 30));
    return record;
  }
}

export async function deleteArtwork(id) {
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    const list = getFallbackList().filter((item) => item.id !== id);
    setFallbackList(list);
  }
}

export async function seedSampleArtworksIfNeeded() {
  try {
    if (localStorage.getItem(SEEDED_KEY) === 'true') {
      return await getAllArtworks();
    }
    const existing = await getAllArtworks();
    if (existing.length > 0) {
      localStorage.setItem(SEEDED_KEY, 'true');
      return existing;
    }

    const samples = [
      {
        id: 'sample_rainbow_sky',
        title: 'Sunny Rainbow Meadow',
        mode: 'draw',
        dataUrl: generateSampleArtDataUrl('rainbow'),
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        id: 'sample_happy_dino',
        title: 'Dino Friend Painting',
        mode: 'draw',
        dataUrl: generateSampleArtDataUrl('dino'),
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: 'sample_space_rocket',
        title: 'Rocket to the Stars',
        mode: 'magic-paint',
        dataUrl: generateSampleArtDataUrl('space'),
        createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      },
    ];

    for (const s of samples) {
      await saveArtwork(s);
    }
    localStorage.setItem(SEEDED_KEY, 'true');
    return await getAllArtworks();
  } catch {
    return [];
  }
}
