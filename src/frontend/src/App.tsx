import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import AppLayout from "./components/layout/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import ExerciseLibraryPage from "./pages/ExerciseLibraryPage";
import ProgressTrackerPage from "./pages/ProgressTrackerPage";
import TrainingProgramsPage from "./pages/TrainingProgramsPage";
import WorkoutPlannerPage from "./pages/WorkoutPlannerPage";

export type Page =
  | "dashboard"
  | "workouts"
  | "exercises"
  | "progress"
  | "programs";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />;
      case "workouts":
        return <WorkoutPlannerPage />;
      case "exercises":
        return <ExerciseLibraryPage />;
      case "progress":
        return <ProgressTrackerPage />;
      case "programs":
        return <TrainingProgramsPage />;
    }
  };

  return (
    <>
      <AppLayout currentPage={currentPage} onPageChange={setCurrentPage}>
        {renderPage()}
      </AppLayout>
      <Toaster />
    </>
  );
}
