import { useCallback, useEffect, useState } from 'react';
import {
  deleteArtwork as dbDelete,
  getAllArtworks,
  saveArtwork as dbSave,
  seedSampleArtworksIfNeeded,
} from '../utils/storage';

export function useLocalArtwork({ seedSamples = true } = {}) {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = seedSamples ? await seedSampleArtworksIfNeeded() : await getAllArtworks();
      setArtworks(list);
    } catch (err) {
      setError('Could not load saved artwork from this device.');
    } finally {
      setLoading(false);
    }
  }, [seedSamples]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const save = useCallback(async (artwork) => {
    const saved = await dbSave(artwork);
    setArtworks((prev) => {
      const filtered = prev.filter((item) => item.id !== saved.id);
      return [saved, ...filtered];
    });
    return saved;
  }, []);

  const remove = useCallback(async (id) => {
    await dbDelete(id);
    setArtworks((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return { artworks, loading, error, refresh, save, remove };
}
