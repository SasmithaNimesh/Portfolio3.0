import { useCallback, useEffect, useRef, useState } from 'react';

export type OverlayName = 'about' | 'research' | 'contact' | 'projects';
export interface AppRoute {
  name: 'home' | OverlayName;
  projectId: string | null;
}

const HOME_ROUTE: AppRoute = { name: 'home', projectId: null };

interface OverlayHistoryState {
  __snOverlay?: boolean;
  __snDepth?: number;
  __snDirect?: boolean;
}

const getBaseUrl = () =>
  `${window.location.pathname}${window.location.search}`;

function readRoute(): AppRoute {
  const raw = window.location.hash;
  if (!raw.startsWith('#/')) return HOME_ROUTE;

  const path = raw.slice(2).replace(/\/+$/, '');
  const [name, rawId] = path.split('/');

  if (name === 'projects') {
    return {
      name: 'projects',
      projectId: rawId ? decodeURIComponent(rawId) : null,
    };
  }

  if (name === 'about' || name === 'research' || name === 'contact') {
    return { name, projectId: null };
  }

  return HOME_ROUTE;
}

function toHash(route: AppRoute): string | null {
  if (route.name === 'home') return null;
  if (route.name === 'projects' && route.projectId) {
    return `#/projects/${encodeURIComponent(route.projectId)}`;
  }
  return `#/${route.name}`;
}

function getOverlayState(): OverlayHistoryState {
  const state = window.history.state;
  return state && typeof state === 'object' ? (state as OverlayHistoryState) : {};
}

/**
 * Lightweight hash-backed overlay router.
 *
 * The portfolio is a single editorial page; its full-screen overlays (About,
 * Research, Contact, Projects, and project details) behave like pages. This
 * hook gives them direct URLs, refresh persistence, and browser back/forward
 * support without pulling in a routing dependency.
 *
 * Routes: #/about, #/research, #/contact, #/projects, #/projects/<id>
 */
export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(() => readRoute());
  const closingRef = useRef(false);

  useEffect(() => {
    const initial = readRoute();
    const state = getOverlayState();

    // A direct visit or refresh on an overlay URL is treated as an entry point:
    // closing it should return to the homepage URL, never leave the site.
    if (initial.name !== 'home') {
      window.history.replaceState(
        { ...state, __snOverlay: true, __snDepth: 1, __snDirect: true },
        '',
        window.location.href
      );
    } else if (window.location.hash.startsWith('#/')) {
      // Unknown overlay path: normalize to the homepage URL.
      window.history.replaceState(
        { __snOverlay: false, __snDepth: 0, __snDirect: false },
        '',
        getBaseUrl()
      );
    }

    const sync = () => {
      closingRef.current = false;
      setRoute(readRoute());
    };
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  const openRoute = useCallback((next: Omit<AppRoute, 'projectId'> & { projectId?: string | null }) => {
    const nextRoute: AppRoute = { name: next.name, projectId: next.projectId ?? null };
    const hash = toHash(nextRoute);
    if (!hash) return;

    closingRef.current = false;

    if (window.location.hash === hash) {
      setRoute(nextRoute);
      return;
    }

    const state = getOverlayState();
    window.history.pushState(
      {
        __snOverlay: true,
        __snDepth: (state.__snDepth ?? 0) + 1,
        __snDirect: Boolean(state.__snDirect),
      },
      '',
      hash
    );
    setRoute(nextRoute);
  }, []);

  const closeRoute = useCallback(() => {
    if (closingRef.current) return;
    const state = getOverlayState();

    if (state.__snOverlay && !state.__snDirect && (state.__snDepth ?? 0) > 0) {
      // Return to the entry the overlay was opened from (popstate syncs route).
      // Guard against a second close while the traversal is still settling.
      closingRef.current = true;
      window.setTimeout(() => {
        closingRef.current = false;
      }, 300);
      window.history.go(-(state.__snDepth ?? 1));
      return;
    }

    window.history.replaceState(
      { __snOverlay: false, __snDepth: 0, __snDirect: false },
      '',
      getBaseUrl()
    );
    setRoute(HOME_ROUTE);
  }, []);

  /** Leave project detail for the Projects grid without closing the overlay. */
  const backToProjectsGrid = useCallback(() => {
    if (closingRef.current) return;
    const state = getOverlayState();
    const gridRoute: AppRoute = { name: 'projects', projectId: null };
    const gridHash = '#/projects';

    if (state.__snOverlay && !state.__snDirect && (state.__snDepth ?? 0) > 1) {
      closingRef.current = true;
      window.setTimeout(() => {
        closingRef.current = false;
      }, 300);
      window.history.back();
      return;
    }

    window.history.replaceState(
      {
        __snOverlay: true,
        __snDepth: 1,
        __snDirect: Boolean(state.__snDirect),
      },
      '',
      gridHash
    );
    setRoute(gridRoute);
  }, []);

  return { route, openRoute, closeRoute, backToProjectsGrid };
}
