import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

interface RouterContextValue {
  pathname: string;
  navigate: (path: string, options?: {replace?: boolean; scrollTop?: boolean}) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
});

function normalizePath(raw: string): string {
  const withoutHash = raw.split('#')[0] || '/';
  const withoutQuery = withoutHash.split('?')[0] || '/';
  let stripped = withoutQuery;
  if (BASE_PREFIX && (stripped === BASE_PREFIX || stripped.startsWith(`${BASE_PREFIX}/`))) {
    stripped = stripped.slice(BASE_PREFIX.length) || '/';
  }
  if (stripped.length > 1 && stripped.endsWith('/')) {
    return stripped.slice(0, -1);
  }
  return stripped || '/';
}

function toBrowserPath(routePath: string): string {
  const clean = normalizePath(routePath);
  if (!BASE_PREFIX) return clean;
  return clean === '/' ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${clean}`;
}

export function RouterProvider({children}: {children: React.ReactNode}) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const handlePop = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const navigate = useCallback((path: string, options?: {replace?: boolean; scrollTop?: boolean}) => {
    const hashIndex = path.indexOf('#');
    const hash = hashIndex >= 0 ? path.slice(hashIndex + 1) : '';
    const cleanPath = normalizePath(path);

    if (typeof window !== 'undefined') {
      const browserPath = toBrowserPath(cleanPath);
      const targetUrl = hash ? `${browserPath}#${hash}` : browserPath;
      if (options?.replace) {
        window.history.replaceState({}, '', targetUrl);
      } else if (window.location.pathname !== browserPath || window.location.hash !== (hash ? `#${hash}` : '')) {
        window.history.pushState({}, '', targetUrl);
      }
      setPathname(cleanPath);

      if (hash) {
        requestAnimationFrame(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({behavior: 'smooth', block: 'start'});
          }
        });
      } else if (options?.scrollTop !== false) {
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    }
  }, []);

  return <RouterContext.Provider value={{pathname, navigate}}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({to, onClick, children, ...rest}: LinkProps) {
  const {navigate} = useRouter();
  const href = to.startsWith('#') || to.startsWith('http') ? to : toBrowserPath(to);
  return (
    <a
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
        e.preventDefault();
        if (onClick) onClick(e);
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
