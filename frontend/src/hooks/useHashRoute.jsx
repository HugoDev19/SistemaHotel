import { useCallback, useEffect, useState } from 'react';

const DEFAULT_PATH = '/';

export function normalizeHash(hash) {
  const path = (hash || DEFAULT_PATH).replace(/^#/, '') || DEFAULT_PATH;
  return path.startsWith('/') ? path : `/${path}`;
}

export function useHashRoute() {
  const [path, setPath] = useState(() => normalizeHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setPath(normalizeHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((to) => {
    const next = to.startsWith('/') ? to : `/${to}`;
    const hash = next === '/' ? '#/' : `#${next}`;
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    setPath(next);
  }, []);

  return { path, navigate };
}
