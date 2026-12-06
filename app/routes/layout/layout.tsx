import { Outlet, useOutletContext } from "react-router";
import { Bot, NotebookPen } from "lucide-react";
import { NavBar } from "@/components/layout/NavBar";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { StudentNotesPanel } from "@/components/content/StudentNotesPanel";
import { GlobalSearch } from "@/components/layout/GlobalSearch";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useSession } from "@/hooks/useSession";

type LayoutContext = {
  isNavBarOpen: boolean;
  closeNavBar: () => void;
  openPanel: "notes" | "ai-tutor" | null;
  togglePanel: (panel: "notes" | "ai-tutor") => void;
  closePanel: () => void;
};

export default function Layout() {
  const {
    isNavBarOpen,
    closeNavBar,
    openPanel,
    togglePanel,
    closePanel,
  } = useOutletContext<LayoutContext>();
  const session = useSession();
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
      <NavBar isOpen={isNavBarOpen} closeNavBar={closeNavBar} />
      <main className="relative flex min-h-0 flex-col">
        <div className="flex shrink-0 flex-wrap items-center gap-4 pb-4">
          <Card className="min-w-0 flex-1 basis-64 p-4!">
            <GlobalSearch closeNavBar={closeNavBar} />
          </Card>
          {session && (
            <Card maxContent className="flex shrink-0 items-center gap-2 p-2!">
              <Button
                ariaLabel="Notes"
                icon={<NotebookPen />}
                pressed={openPanel === "notes"}
                onClick={() => {
                  togglePanel("notes");
                  closeNavBar();
                }}
              />
              <Button
                ariaLabel="AI Tutor"
                icon={<Bot />}
                pressed={openPanel === "ai-tutor"}
                onClick={() => {
                  togglePanel("ai-tutor");
                  closeNavBar();
                }}
              />
            </Card>
          )}
        </div>
        <div
          id="student-notes-panel-host"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-40 w-[calc(100%_-_0.1rem)]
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
