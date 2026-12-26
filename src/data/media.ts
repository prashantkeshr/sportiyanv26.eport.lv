import { useEffect, useState } from 'react';

export interface MediaItem {
  url: string; mid?: string; thumb?: string; pageUrl: string; author: string;
  license: string; licenseUrl?: string;
}
export type MediaMap = Record<string, MediaItem>;

const cache = new Map<string, Promise<MediaMap>>();

/** Keyed by entity id. Files live in public/media/<kind>.json. */
export function useMedia(kind: 'athletes' | 'sports'): MediaMap {
  const [map, setMap] = useState<MediaMap>({});
  useEffect(() => {
    let alive = true;
    let p = cache.get(kind);
    if (!p) {
      p = fetch(`${import.meta.env.BASE_URL}media/${kind}.json`)
        .then(r => (r.ok ? (r.json() as Promise<MediaMap>) : {}))
        .catch(() => ({}));
      cache.set(kind, p);
    }
    p.then(m => { if (alive) setMap(m); });
    return () => { alive = false; };
  }, [kind]);
  return map;
}
