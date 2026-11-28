import { useState, useEffect } from 'react';

type Theme = 'dark' | 'light' | 'system';

function resolvedTheme(pref: Theme): 'dark' | 'light' {
  if (pref === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return pref;
}

export function useTheme() {
  const [pref, setPref] = useState<Theme>(() => {
    try {
      return (localStorage.getItem('sportiya:theme') as Theme) ?? 'dark';
    } catch { return 'dark'; }
  });

  useEffect(() => {
    const theme = resolvedTheme(pref);
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-theme-pref', pref);
    try { localStorage.setItem('sportiya:theme', pref); } catch {}
  }, [pref]);

  return { pref, setTheme: setPref, theme: resolvedTheme(pref) };
}
