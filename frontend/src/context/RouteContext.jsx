import { createContext, useContext, useEffect } from 'react';
import { useHashRoute, normalizeHash } from '../hooks/useHashRoute';

const RouteContext = createContext(null);

export function RouteProvider({ children }) {
  const route = useHashRoute();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route.path]);

  return <RouteContext.Provider value={route}>{children}</RouteContext.Provider>;
}

export function useRoute() {
  const ctx = useContext(RouteContext);
  if (!ctx) throw new Error('useRoute requiere RouteProvider');
  return ctx;
}

export function NavHashLink({ to, children, className, end = true, onClick }) {
  const { path, navigate } = useRoute();
  const target = to.startsWith('/') ? to : `/${to}`;
  const isActive =
    end === false
      ? path === target || path.startsWith(`${target}/`)
      : path === target || (target === '/' && (path === '/' || path === ''));

  const href = target === '/' ? '#/' : `#${target}`;
  const baseClass = typeof className === 'function' ? className({ isActive }) : className || '';
  const cls = `${baseClass}${isActive ? ' site-nav-link--active' : ''}`.trim();

  function handleClick(e) {
    e.preventDefault();
    navigate(target);
    onClick?.();
  }

  return (
    <a href={href} className={cls || undefined} onClick={handleClick} aria-current={isActive ? 'page' : undefined}>
      {children}
    </a>
  );
}

export { normalizeHash };
