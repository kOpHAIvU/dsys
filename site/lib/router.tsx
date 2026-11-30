import * as React from 'react';

/** Minimal history router: the docs only need a handful of flat routes, so no router dependency. */
const RouterContext = React.createContext<{ path: string; navigate: (to: string) => void }>({
  path: '/',
  navigate: () => {},
});

function currentPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = React.useState(currentPath);

  React.useEffect(() => {
    const onPop = () => setPath(currentPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = React.useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    if (url.pathname + url.hash === window.location.pathname + window.location.hash) return;
    window.history.pushState(null, '', url.pathname + url.hash);
    setPath(url.pathname.replace(/\/+$/, '') || '/');
    if (url.hash) {
      requestAnimationFrame(() => document.getElementById(url.hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo({ top: 0 });
    }
  }, []);

  const value = React.useMemo(() => ({ path, navigate }), [path, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return React.useContext(RouterContext);
}

/** In-app link: plain `<a>` (so middle-click / new tab work) that navigates without a reload. */
export function Link({ href, onClick, ...props }: React.ComponentProps<'a'> & { href: string }) {
  const { navigate } = useRouter();
  return (
    <a
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          href.startsWith('http')
        ) {
          return;
        }
        event.preventDefault();
        navigate(href);
      }}
      {...props}
    />
  );
}
