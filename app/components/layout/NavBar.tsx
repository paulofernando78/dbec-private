import { useSession } from "@/hooks/useSession";
import { Link, useLocation, useNavigate } from "react-router";
import { links } from "@/data/nav-bar-links";
import { useEffect, useState, type ElementType } from "react";
import {
  Bot,
  Check,
  Eye,
  LockKeyhole,
  MoonStar,
  NotebookPen,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlobalSearch } from "@/components/layout/GlobalSearch";
import { ActionTextRow } from "@/components/content/ActionTextRow";
import { DASHBOARD_PATH_STORAGE_KEY } from "@/utils/session-storage";
import {
  isGrammarTopicCompleted,
  subscribeToGrammarProgress,
} from "@/utils/grammar-progress";
import type { SidePanel } from "@/utils/side-panel";
import { Surface } from "@/components/ui/Surface";

type NavBarProps = {
  isOpen: boolean;
  closeNavBar: () => void;
  openPanel: SidePanel | null;
  togglePanel: (panel: SidePanel) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
};

export function NavBar({
  isOpen,
  closeNavBar,
  openPanel,
  togglePanel,
  isDarkMode,
  toggleDarkMode,
}: NavBarProps) {
  const session = useSession();
  const dashboardPath = session
    ? (session.dashboardPath ?? "/dashboard")
    : null;
  const location = useLocation();
  const navigate = useNavigate();
  const [, setGrammarProgressVersion] = useState(0);
  useEffect(() => subscribeToGrammarProgress(() => {
    setGrammarProgressVersion((version) => version + 1);
  }), []);
  useEffect(() => {
    if (dashboardPath)
      localStorage.setItem(DASHBOARD_PATH_STORAGE_KEY, dashboardPath);
    else if (session === null)
      localStorage.removeItem(DASHBOARD_PATH_STORAGE_KEY);
  }, [dashboardPath, session]);

  const linkWrapperClass =
    "block rounded-xl no-underline hover:no-underline focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-offset-2";

  const renderNavigationIcon = (Icon: ElementType, completed = false) => (
    <span
      aria-hidden="true"
      className="relative grid size-10 shrink-0 place-items-center rounded-xl border border-(--button-border) bg-linear-to-b from-(--button-outer-start) to-(--button-outer-end) p-0.75 text-(--button-text) shadow-sm"
    >
      <span className="absolute inset-1 grid place-items-center rounded-lg bg-linear-to-b from-(--button-inner-start) to-(--button-inner-end)">
        {completed ? (
          <Check className="size-4.5 stroke-(--button-icon)" />
        ) : (
          <Icon className="size-4.5 stroke-(--button-icon)" />
        )}
      </span>
    </span>
  );

  const renderNavigationLabel = (href: string, label: string) => (
    <span
      className={`font-bold ${href === "/authentic-content" ? "normal-case" : "uppercase"}`}
    >
      {label}
    </span>
  );

  const renderNavigationButton = (
    href: string,
    label: string,
    Icon: ElementType,
    className = "",
    locked = false,
    signedOutAction?: () => void,
    isActive = false,
  ) => {
    // O cadeado é “precisa entrar”: com sessão aberta o link funciona normal.
    const isLocked = locked && !session;
    const isExternal = /^https?:\/\//i.test(href);
    const [hrefPath, hrefHash = ""] = href.split("#");
    const isCurrentDestination =
      location.pathname === hrefPath &&
      (!hrefHash || location.hash === `#${hrefHash}`);
    const isCompleted =
      !isExternal &&
      href.startsWith("/grammar/") &&
      isGrammarTopicCompleted(href.slice("/grammar/".length));

    // Links internos são âncoras de verdade: abrem na área principal e podem
    // ser abertos em outra aba.
    if (!isExternal && !isLocked && !signedOutAction) {
      return (
        <Link
          to={href}
          onClick={closeNavBar}
          aria-current={isActive || isCurrentDestination ? "page" : undefined}
          className={`${linkWrapperClass} ${className}`}
        >
          <ActionTextRow
            as="div"
            gap="gap-3"
            action={renderNavigationIcon(Icon, isCompleted)}
          >
            {renderNavigationLabel(href, label)}
          </ActionTextRow>
        </Link>
      );
    }

    if (isExternal && !isLocked) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeNavBar}
          className={`${linkWrapperClass} ${className}`}
        >
          <ActionTextRow
            as="div"
            gap="gap-3"
            action={renderNavigationIcon(Icon)}
          >
            {renderNavigationLabel(href, label)}
          </ActionTextRow>
        </a>
      );
    }

    return (
      <ActionTextRow
        as="div"
        gap="gap-3"
        textAtTop={isLocked}
        className={className}
        action={
          <Button
            ariaLabel={label}
            pressed={
              isActive ||
              (href === dashboardPath
                ? Boolean(session) && location.pathname.startsWith(hrefPath)
                : isCurrentDestination)
            }
            icon={isLocked ? <LockKeyhole /> : isCompleted ? <Check /> : <Icon />}
            onClick={() => {
              if (isLocked) return;
              if (signedOutAction && !session) {
                signedOutAction();
                closeNavBar();
                return;
              }
              navigate(href);
              closeNavBar();
            }}
            disabled={isLocked}
            ariaDisabled={isLocked}
            className="size-10! p-0.75!"
          />
        }
      >
        {renderNavigationLabel(href, label)}
      </ActionTextRow>
    );
  };
  const renderPanelButton = (
    panel: "notes" | "ai-tutor",
    label: string,
    Icon: ElementType,
    className = "",
  ) => {
    return (
      <ActionTextRow
        as="div"
        gap="gap-3"
        className={className}
        action={
          <Button
            ariaLabel={label}
            pressed={openPanel === panel}
            icon={<Icon />}
            onClick={() => {
              togglePanel(panel);
              closeNavBar();
            }}
            className="size-10! p-0.75!"
          />
        }
      >
        <span className="font-bold uppercase">{label}</span>
      </ActionTextRow>
    );
  };
  const navbarBlockStyle = `
    p-4 rounded-xl bg-gray-200
  `;
  // Todas as páginas de jogo (UNO, Draw & Guess, Scrabble e os jogos do
  // builder) têm a própria busca dentro da partida, e os lobbies com "How to
  // play" não precisam da busca global. O índice /games continua com ela.
  const gamePageSegments = location.pathname.split("/").filter(Boolean);
  const hidesGlobalSearch =
    gamePageSegments[0] === "games" && gamePageSegments.length > 1;

  return (
    <Surface
      as="nav"
      className={`p-4 space-y-4 h-full min-h-0 w-max! overflow-y-auto text-gray-500! transition-transform duration-500 ease-in-out z-20
      max-[920px]:absolute max-[920px]:left-0 max-[920px]:top-0 max-[920px]:max-w-full
      max-[420px]:w-full
      ${isOpen ? "max-[920px]:translate-x-0" : "max-[920px]:-translate-x-full max-[920px]:invisible"}`}
    >
      {!hidesGlobalSearch && (
        <div className={`${navbarBlockStyle} min-w-64`}>
          <GlobalSearch closeNavBar={closeNavBar} />
        </div>
      )}
      <div className={navbarBlockStyle}>
        <div className="space-y-2">
          <div>
            <ActionTextRow
              as="div"
              gap="gap-3"
              action={
                <Button
                  ariaLabel={isDarkMode ? "Light mode" : "Dark mode"}
                  pressed={isDarkMode}
                  icon={isDarkMode ? <Sun /> : <MoonStar />}
                  onClick={toggleDarkMode}
                  className="size-10! p-0.75!"
                />
              }
            >
              <span className="font-bold uppercase">
                {isDarkMode ? "light" : "dark"}
              </span>
            </ActionTextRow>
          </div>
          <div>
            {renderNavigationButton(
              dashboardPath ?? "/dashboard",
              "dashboard",
              Eye,
              "",
              false,
              () => togglePanel("dashboard"),
              openPanel === "dashboard",
            )}
          </div>
          <div>{renderPanelButton("notes", "notes", NotebookPen)}</div>
          <div>{renderPanelButton("ai-tutor", "IA Tutor", Bot)}</div>
        </div>
      </div>
      {links.map((item) => {
        if ("group" in item) {
          return (
            <div key={item.group} className={navbarBlockStyle}>
              <p className="mb-5 font-black uppercase tracking-wider">
                {item.group}
              </p>
              <div className="space-y-2">
                {item.children.map((child) => {
                  if ("subgroup" in child) {
                    return (
                      <div key={child.subgroup} className="pt-2 first:pt-0">
                        <p className="mb-2 text-xs font-black uppercase tracking-wider text-gray-400">
                          {child.subgroup}
                        </p>
                        <div className="space-y-2">
                          {child.children.map(
                            ({ href, label, icon: Icon, locked }) =>
                              Icon ? (
                                <div key={href}>
                                  {renderNavigationButton(
                                    href,
                                    label,
                                    Icon,
                                    "",
                                    locked,
                                  )}
                                </div>
                              ) : null,
                          )}
                        </div>
                      </div>
                    );
                  }

                  const { href, label, icon: Icon, locked, divider } = child;
                  return Icon ? (
                    <div
                      key={href}
                      className={divider ? "border-t border-gray-300 pt-4" : undefined}
                    >
                      {renderNavigationButton(href, label, Icon, "", locked)}
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          );
        }

        const { href, label, icon: Icon } = item;

        return (
          <div key={href}>
            {href && Icon && renderNavigationButton(href, label, Icon, "mb-2")}
          </div>
        );
      })}
    </Surface>
  );
}
