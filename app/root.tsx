import { useState, useEffect, useLayoutEffect } from "react";

import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useBlocker,
  useLocation,
  useNavigation,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import {
  SessionProvider,
  useSession,
  useSessionExpired,
} from "@/hooks/useSession";

import { Header } from "@/components/layout/Header";
import { AccountBar } from "@/components/layout/AccountBar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button/Button";
import { House, Info, LoaderCircle, LogIn, LogOut, Menu, MoonStar, Sun } from "lucide-react";
import { Surface } from "./components/ui/Surface";
import { StudentActivityTracker } from "./components/layout/StudentActivityTracker";
import { clearPersistedSessionState } from "@/utils/session-storage";
import type { SidePanel } from "@/utils/side-panel";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <SessionProvider>
      <StudentActivityTracker />
      <AppContent />
    </SessionProvider>
  );
}

function showExpiredLogin(next: string) {
  const params = new URLSearchParams({ login: "expired", next });
  window.location.replace(`/?${params}`);
}

function AppContent() {
  const location = useLocation();
  const isPresentationPage =
    location.pathname === "/" ||
    location.pathname === "/about" ||
    location.pathname === "/placement-test";
  // Os jogos online não mostram o cartão de conta no topo, então a faixa
  // global também não aparece nessas telas.
  const isGamePage = /^\/games\/(uno|draw|scrabble)\/?$/.test(
    location.pathname,
  );
  const [isNavBarOpen, setIsNavBarOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState<SidePanel | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const session = useSession();
  const isAuthenticated = Boolean(session);
  // Spinner central enquanto a próxima página carrega. O atraso evita o piscar em navegações rápidas.
  const navigation = useNavigation();
  const [isPageLoading, setIsPageLoading] = useState(false);

  const isSessionExpired = useSessionExpired();
  const expiredNavigation = useBlocker(
    ({ currentLocation, nextLocation }) =>
      (currentLocation.pathname !== nextLocation.pathname ||
        currentLocation.search !== nextLocation.search) &&
      isSessionExpired(),
  );

  useEffect(() => {
    if (expiredNavigation.state !== "blocked") return;
    const { pathname, search, hash } = expiredNavigation.location;
    showExpiredLogin(pathname + search + hash);
  }, [expiredNavigation]);

  useEffect(() => {
    if (session !== null || !isSessionExpired()) return;
    showExpiredLogin(location.pathname + location.search + location.hash);
  }, [
    session,
    isSessionExpired,
    location.pathname,
    location.search,
    location.hash,
  ]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    if (navigation.state === "idle") {
      setIsPageLoading(false);
      return;
    }

    const timeout = window.setTimeout(() => setIsPageLoading(true), 150);
    return () => window.clearTimeout(timeout);
  }, [navigation.state]);

  const handleAuthentication = async () => {
    if (!isAuthenticated) {
      window.dispatchEvent(new Event("dbec:open-login"));
      return;
    }

    await fetch("/api/logout", { method: "POST" });
    clearPersistedSessionState();
    window.location.assign("/");
  };

  useLayoutEffect(() => {
    // Âncoras (#section-5) saltam para o alvo; qualquer outra navegação recomeça no topo.
    const hash = decodeURIComponent(location.hash.replace(/^#/, ""));
    const anchor = hash ? document.getElementById(hash) : null;
    if (anchor) {
      anchor.scrollIntoView({ block: "start" });
      return;
    }

    window.scrollTo(0, 0);

    const contentScroll = document.getElementById("content-scroll");
    if (contentScroll) contentScroll.scrollTop = 0;

    document
      .querySelectorAll<HTMLElement>("[data-scroll-container]")
      .forEach((container) => {
        container.scrollTo({ top: 0, behavior: "instant" });
      });
  }, [location.key, location.hash]);

  const toggleNav = () => {
    setIsNavBarOpen((prev) => !prev);
  };

  const closeNavBar = () => {
    setIsNavBarOpen(false);
  };

  const togglePanel = (panel: SidePanel) => {
    setOpenPanel((current) => (current === panel ? null : panel));
  };

  const closePanel = () => {
    setOpenPanel(null);
  };

  useEffect(() => {
    const mobileBreakpoint = window.matchMedia("(max-width: 700px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsNavBarOpen(false);
        setOpenPanel(null);
      }
    };

    mobileBreakpoint.addEventListener("change", handleBreakpointChange);

    return () => {
      mobileBreakpoint.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  if (/^\/games\/[^/]+\/[^/]+\/?$/.test(location.pathname)) {
    return <Outlet />;
  }

  return (
    <div className="app">
      <div className="app-container">
        {location.pathname === "/" && !isAuthenticated && (
          <Surface className="flex min-h-10.25 items-center justify-between gap-2 p-4">
            <div className="flex items-center gap-2">
              <Button ariaLabel="Home" icon={<House />} href="/" pressed />
              <Button ariaLabel="Info" icon={<Info />} href="/about" />
              <div aria-hidden="true" className="h-10 w-[0.15rem] shrink-0 bg-gray-400/50" />
              <Button ariaLabel="Entrar" title="Entrar" icon={<LogIn />} href="/welcome" />
            </div>
            <Button
              ariaLabel={isDarkMode ? "Light mode" : "Dark mode"}
              icon={isDarkMode ? <Sun /> : <MoonStar />}
              pressed={isDarkMode}
              onClick={() => setIsDarkMode((current) => !current)}
            />
          </Surface>
        )}
        {(!isPresentationPage || isAuthenticated) && !isGamePage && (
          <Surface className="flex items-center justify-between gap-3 p-4">
            <div className="flex min-w-0 items-center gap-3">
              {!isPresentationPage && (
                <Button
                  ariaLabel="Menu"
                  icon={<Menu />}
                  onClick={toggleNav}
                  className="size-10! p-0.75! min-[920px]:hidden!"
                />
              )}
              {!isPresentationPage && (
                <Button
                  ariaLabel={isAuthenticated ? "Log out" : "Log in"}
                  icon={isAuthenticated ? <LogOut /> : <LogIn />}
                  onClick={handleAuthentication}
                />
              )}
              <AccountBar className="self-start translate-y-px" />
            </div>
          </Surface>
        )}
        <Header />
        <div className="app-content">
          <div
            id="content-scroll"
            className={`app-scrollArea ${isPresentationPage ? "app-scrollArea--document" : ""}`}
          >
            <Outlet
              context={{
                isNavBarOpen,
                closeNavBar,
                openPanel,
                togglePanel,
                closePanel,
                isDarkMode,
                toggleDarkMode: () => setIsDarkMode((current) => !current),
              }}
            />
          </div>
        </div>
        {location.pathname !== "/" && <Footer />}
      </div>

        {location.pathname === "/" && (
          <div className="fixed bottom-4 right-4 z-20">
            <a
              href="https://wa.me/55944776901"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fale comigo pelo WhatsApp"
              className="group relative grid h-15 w-15 shrink-0 cursor-pointer place-items-center rounded-full border border-(--button-border) bg-linear-to-b from-(--button-outer-start) to-(--button-outer-end) p-[3px] text-(--button-text) shadow-[0_1px_1px_rgba(0,0,0,0.3)] transition-[transform,box-shadow] duration-80 hover:-translate-y-0.5 active:scale-[0.995] active:shadow-[0_0px_1px_rgba(0,0,0,0.5)]"
            >
              <span className="grid size-full place-items-center rounded-full bg-linear-to-b from-(--button-inner-start) to-(--button-inner-end)">
                {/* Whataspp */}
                <img
                  src="/media/images/icons/contacts/whatsapp.png"
                  alt="WhatsApp"
                  width={35}
                  height={35}
                />
              </span>
            </a>
          </div>
        )}
      {isPageLoading && (
        <div
          className="pointer-events-none fixed inset-0 z-50 grid place-items-center"
          role="status"
          aria-live="polite"
        >
          <span className="grid size-16 place-items-center rounded-full border border-(--button-border) bg-(--surface) shadow-xl">
            <LoaderCircle
              aria-hidden="true"
              className="size-6 animate-spin text-(--text-color)"
            />
          </span>
          <span className="sr-only">Loading.…</span>
        </div>
      )}
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
