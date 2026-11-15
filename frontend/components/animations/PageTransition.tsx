"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

type NavigateFn = (href: string) => Promise<void> | void;
let globalNavigate: NavigateFn | null = null;

/**
 * Trigger the full-screen wipe page transition from anywhere in the app.
 *
 * Usage:
 *   import { navigateWithTransition } from "@/components/animations/PageTransition";
 *   navigateWithTransition("/gallery");
 */
export const navigateWithTransition: NavigateFn = (href: string) => {
  if (globalNavigate) {
    return globalNavigate(href);
  } else if (typeof window !== "undefined") {
    window.location.href = href;
  }
};

// Expose globally on window for convenience
if (typeof window !== "undefined") {
  (
    window as unknown as { navigateWithTransition: NavigateFn }
  ).navigateWithTransition = navigateWithTransition;
}

interface PageTransitionContextType {
  navigate: (href: string) => Promise<void> | void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextType>({
  navigate: navigateWithTransition,
  isTransitioning: false,
});

export const usePageTransition = () => useContext(PageTransitionContext);

// --- Timing ---------------------------------------------------------------
// Phase 1 (cover):  overlay rises from the bottom and covers the page.
// Phase 2 (reveal): overlay keeps travelling upward and exits at the top,
//                   uncovering the new page. One continuous direction of travel.
const COVER_MS = 650;
const REVEAL_MS = 750;
const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const ROUTE_TIMEOUT_MS = 1500; // safety net if the route never reports in
const QUERY_ONLY_WAIT_MS = 150; // same pathname, only ?query changed

const slide = (overlay: HTMLElement, from: number, to: number, ms: number) =>
  overlay.animate(
    [
      { transform: `translate3d(0, ${from}%, 0)` },
      { transform: `translate3d(0, ${to}%, 0)` },
    ],
    { duration: ms, easing: EASE, fill: "forwards" }
  );

const nextFrames = (count = 2) =>
  new Promise<void>((resolve) => {
    const step = (n: number) =>
      requestAnimationFrame(() => (n <= 1 ? resolve() : step(n - 1)));
    step(count);
  });

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const overlayRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Keep the outgoing page frozen underneath while the overlay covers it
  const [displayChildren, setDisplayChildren] = useState(children);
  const pendingChildrenRef = useRef<React.ReactNode>(children);
  pendingChildrenRef.current = children;

  // Resolved by the pathname effect once Next has delivered the new route
  const routeReadyRef = useRef<(() => void) | null>(null);
  const pathnameRef = useRef(pathname);

  useEffect(() => {
    pathnameRef.current = pathname;
    routeReadyRef.current?.();
  }, [pathname]);

  const waitForRoute = (timeoutMs: number) =>
    new Promise<void>((resolve) => {
      const done = () => {
        clearTimeout(timer);
        routeReadyRef.current = null;
        resolve();
      };
      const timer = setTimeout(done, timeoutMs);
      routeReadyRef.current = done;
    });

  /**
   * Shared cover -> swap -> reveal sequence used by link clicks,
   * programmatic navigation and back/forward.
   */
  const runTransition = async (swapRoute: () => Promise<void>) => {
    const overlay = overlayRef.current;
    if (!overlay) {
      await swapRoute();
      return;
    }

    isTransitioningRef.current = true;
    setIsTransitioning(true);

    overlay.style.display = "block";
    overlay.style.pointerEvents = "auto";

    const cover = slide(overlay, 100, 0, COVER_MS);
    try {
      await cover.finished;
    } catch {
      // animation interrupted
    }

    // The page is fully covered: change route and reset scroll invisibly
    await swapRoute();

    window.scrollTo(0, 0);
    const lenis = (
      window as unknown as {
        lenis?: {
          scrollTo: (y: number, opts?: { immediate: boolean }) => void;
        };
      }
    ).lenis;
    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(0, { immediate: true });
    }

    setDisplayChildren(pendingChildrenRef.current);
    await nextFrames(2); // let the new page paint underneath

    const reveal = slide(overlay, 0, -100, REVEAL_MS);
    try {
      await reveal.finished;
    } catch {
      // animation interrupted
    }

    cover.cancel();
    reveal.cancel();
    overlay.style.display = "none";
    overlay.style.pointerEvents = "none";

    isTransitioningRef.current = false;
    setIsTransitioning(false);
  };

  const executeTransition: NavigateFn = async (targetUrl) => {
    if (isTransitioningRef.current) return;

    let parsed: URL;
    try {
      parsed = new URL(targetUrl, window.location.href);
    } catch {
      router.push(targetUrl);
      return;
    }

    const current = new URL(window.location.href);
    if (
      parsed.pathname === current.pathname &&
      parsed.search === current.search
    ) {
      return;
    }

    if (prefersReducedMotion()) {
      router.push(targetUrl);
      return;
    }

    const samePath = parsed.pathname === current.pathname;

    await runTransition(async () => {
      const ready = waitForRoute(
        samePath ? QUERY_ONLY_WAIT_MS : ROUTE_TIMEOUT_MS
      );
      router.push(targetUrl);
      await ready;
    });
  };

  // Always point at the latest closure so listeners never go stale
  const executeRef = useRef(executeTransition);
  executeRef.current = executeTransition;

  // Register global navigate function
  useEffect(() => {
    globalNavigate = (href) => executeRef.current(href);
    return () => {
      globalNavigate = null;
    };
  }, []);

  // Sync displayed children whenever we are not mid-transition
  useEffect(() => {
    if (!isTransitioningRef.current) {
      setDisplayChildren(children);
    }
  }, [children]);

  // Delegated link clicks
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;

      if (anchor.hasAttribute("data-no-transition")) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      const sameDocument =
        url.pathname === window.location.pathname &&
        url.search === window.location.search;

      // Hash jump on the current page: let the browser / Lenis scroll
      if (sameDocument && url.hash) return;

      // Same URL: do nothing
      if (sameDocument) {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      executeRef.current(anchor.href);
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, []);

  // Browser back / forward
  useEffect(() => {
    const handlePopState = () => {
      if (isTransitioningRef.current) return;
      if (prefersReducedMotion()) return;
      // Hash-only history entries don't change the page
      if (window.location.pathname === pathnameRef.current) return;

      runTransition(async () => {
        await waitForRoute(ROUTE_TIMEOUT_MS);
      });
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PageTransitionContext.Provider
      value={{ navigate: executeTransition, isTransitioning }}
    >
      {/*
        Full-viewport wipe overlay:
        - z-[200]: above the navbar and modals, so the header is covered
          by the wipe instead of showing on top of it mid-transition
        - bg-foreground: uses the theme's foreground colour
        - Flat leading edge, GPU-accelerated via translate3d
      */}
      <div
        ref={overlayRef}
        id="page-transition-overlay"
        aria-hidden="true"
        className="fixed inset-0 z-200 bg-foreground pointer-events-none will-change-transform"
        style={{
          transform: "translate3d(0, 100%, 0)",
          display: "none",
        }}
      />
      {displayChildren}
    </PageTransitionContext.Provider>
  );
}