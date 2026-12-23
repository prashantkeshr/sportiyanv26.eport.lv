import { useEffect } from 'react';

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    const prev = document.title;
    document.title = title ? `${title} — Sportiya` : 'Sportiya';

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${location.origin}${location.pathname.replace(/\/?$/, '/')}`;

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    let prevDesc = metaDesc?.content ?? '';
    if (description) {
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = description;
    }

    return () => {
      document.title = prev;
      if (metaDesc && description) metaDesc.content = prevDesc;
    };
  }, [title, description]);
}
