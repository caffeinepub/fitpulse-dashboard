import type { ReactNode } from "react";
import type { Page } from "../../App";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const pageTitles: Record<Page, string> = {
  dashboard: "Dashboard",
  workouts: "Workout Planner",
  exercises: "Exercise Library",
  progress: "Progress Tracker",
  programs: "Training Programs",
};

interface AppLayoutProps {
  children: ReactNode;
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export default function AppLayout({
  children,
  currentPage,
  onPageChange,
}: AppLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar currentPage={currentPage} onPageChange={onPageChange} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title={pageTitles[currentPage]} />
        <main className="flex-1 p-6 overflow-auto scrollbar-thin">
          {children}
        </main>
      </div>
    </div>
  );
}
