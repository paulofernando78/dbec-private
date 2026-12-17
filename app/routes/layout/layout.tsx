import { Outlet, useOutletContext } from "react-router";
import { NavBar } from "@/components/layout/NavBar";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { StudentNotesPanel } from "@/components/content/StudentNotesPanel";
import type { SidePanel } from "@/utils/side-panel";

type LayoutContext = {
  isNavBarOpen: boolean;
  closeNavBar: () => void;
  openPanel: SidePanel | null;
  togglePanel: (panel: SidePanel) => void;
  closePanel: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
};

export default function Layout() {
  const {
    isNavBarOpen,
    closeNavBar,
    openPanel,
    togglePanel,
    closePanel,
    isDarkMode,
    toggleDarkMode,
  } = useOutletContext<LayoutContext>();
  return (
    <div
      className="
        relative
        grid
        grid-cols-[max-content_minmax(0,1fr)]
        h-full
        min-h-0
        flex-1
        gap-4 overflow-hidden
        max-[920px]:grid-cols-1!
      "
    >
      <NavBar
        isOpen={isNavBarOpen}
        closeNavBar={closeNavBar}
        openPanel={openPanel}
        togglePanel={togglePanel}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
      <main className="relative flex min-h-0 flex-col">
        <div
          id="student-notes-panel-host"
          className="pointer-events-none absolute top-0 bottom-4 left-1/2 z-40 w-[calc(100%_-_0.1rem)]
          max-w-4xl -translate-x-1/2
          max-[700px]:inset-x-0
          max-[700px]:w-full
          max-[700px]:translate-x-0"
        />
        <div
          className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto pb-1"
          data-scroll-container
        >
          <div className="mr-2">
            <Outlet />
          </div>
        </div>
        <ScrollToTop />
        <StudentNotesPanel activePanel={openPanel} onClose={closePanel} />
      </main>
    </div>
  );
}
