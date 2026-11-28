import { useState, useCallback } from 'react';

export interface FavoriteItem {
  id: string;
  type: 'sport' | 'athlete' | 'team' | 'competition' | 'country';
  label: string;
  route: string;
  icon?: string;
}

const KEY = 'sportiya:favorites';

function load(): FavoriteItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]');
  } catch {
    return [];
  }
}

function save(items: FavoriteItem[]) {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* ignore */ }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(load);

  const toggle = useCallback((item: FavoriteItem) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.id === item.id && f.type === item.type);
      const next = exists
        ? prev.filter(f => !(f.id === item.id && f.type === item.type))
        : [...prev, item];
      save(next);
      return next;
    });
  }, []);

  const isFavorited = useCallback((id: string, type: FavoriteItem['type']) => {
    return favorites.some(f => f.id === id && f.type === type);
  }, [favorites]);

  const clear = useCallback(() => {
    setFavorites([]);
    save([]);
  }, []);

  return { favorites, toggle, isFavorited, clear };
}
