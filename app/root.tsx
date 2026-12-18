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
  useMatches,
  useNavigate,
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
import {
  House,
  Info,
  LayoutDashboard,
  LoaderCircle,
  LogIn,
  LogOut,
  Menu,
  MoonStar,
  Sun,
} from "lucide-react";
import { BrandLogo } from "./components/layout/BrandLogo";
import { Card } from "./components/ui/Card";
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
  const navigate = useNavigate();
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
  // Nas páginas com a barra lateral (layout route), o dark mode fica acima do
  // item Dashboard; nas demais páginas continua no topo global.
  const hasSidebarNav = useMatches().some(
    (match) => match.id === "routes/layout/layout",
  );
  const session = useSession();
  const isAuthenticated = Boolean(session);
  // O “buy me a coffee” é um convite para quem ainda não entrou (“start free”).
  // Depois do login ele sai do topo e, no mesmo lugar, entra a faixa da conta.
  const showCoffee = !session;
  const isWelcomePage = location.pathname === "/welcome";
  const showTopBar =
    !isWelcomePage &&
    (location.pathname !== "/" || showCoffee || isAuthenticated);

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
        {showTopBar && (
          <Card className="flex min-h-10.25 items-center justify-between gap-2">
            {/* A Home fica acessível mesmo com a sessão ativa: quem está logado
                pode passear pelo site e voltar ao painel pelo atalho. */}
            {!isPresentationPage && (
              <Button
                ariaLabel="Home"
                icon={<House />}
                onClick={() => navigate("/")}
              />
            )}
            {isPresentationPage && (
              <div className="flex gap-2">
                <Button
                  ariaLabel="Home"
                  icon={<House />}
                  pressed={location.pathname === "/"}
                  onClick={() => navigate("/")}
                  className="size-10! p-0.75!"
                />
                <Button
                  ariaLabel="About"
                  icon={<Info />}
                  pressed={location.pathname === "/about"}
                  onClick={() => navigate("/about")}
                  className="size-10! p-0.75!"
                />
                <div className="w-[0.15rem] bg-gray-400/50"></div>
                {!session && (
                  <Button
                    ariaLabel="Entrar"
                    title="Entrar"
                    icon={<LogIn />}
                    onClick={() => navigate("/welcome")}
                    className="size-10! p-0.75!"
                  />
                )}
                {isAuthenticated && session?.dashboardPath && (
                  <Button
                    ariaLabel="Dashboard"
                    title="Dashboard"
                    href={session.dashboardPath}
                    icon={<LayoutDashboard />}
                    className="size-10! p-0.75!"
                  />
                )}
              </div>
            )}
            {isPresentationPage && !isAuthenticated && location.pathname !== "/" && (
              <BrandLogo
                variant="header"
                className=" max-w-full translate-y-[0.1rem] dark:invert"
              />
            )}
            {/* {session === undefined ? null : isAuthenticated ? (
              <div
                className={`flex shrink-0 items-center justify-end gap-2 ${isPresentationPage ? "w-10" : "w-22"}`}
              ></div>
            ) : (
              showCoffee && (
                <div className="ml-auto shrink-0">
                  <Contact />
                </div>
              )
            )} */}

            {hasSidebarNav ? (
              <span aria-hidden="true" className="size-10 shrink-0" />
            ) : (
              <div className="flex gap-2">
                <Button
                  ariaLabel={isDarkMode ? "Light mode" : "Dark mode"}
                  icon={isDarkMode ? <Sun /> : <MoonStar />}
                  pressed={isDarkMode}
                  onClick={() => setIsDarkMode((current) => !current)}
                />
              </div>
            )}
          </Card>
        )}
        {(!isPresentationPage || isAuthenticated) && !isGamePage && (
          <Card className="flex items-center justify-between gap-3">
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
          </Card>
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
