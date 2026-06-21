import { Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout";
import AnalyticsPage from "./pages/AnalyticsPage";
import DashboardPage from "./pages/DashboardPage";
import ExamsPage from "./pages/ExamsPage";
import FlashcardsPage from "./pages/FlashcardsPage";
import JournalPage from "./pages/JournalPage";
import LibraryPage from "./pages/LibraryPage";
import ProfilePage from "./pages/ProfilePage";
import ResearchPage from "./pages/ResearchPage";
import SyllabusPage from "./pages/SyllabusPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="/syllabus" element={<SyllabusPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/flashcards" element={<FlashcardsPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/exams" element={<ExamsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}
