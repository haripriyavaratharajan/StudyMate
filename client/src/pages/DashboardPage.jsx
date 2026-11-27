import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from '../components/dashboard/Sidebar';
import Topbar from '../components/dashboard/Topbar';
import DashboardOverview from '../components/dashboard/DashboardOverview';
import SubjectsView from '../components/dashboard/SubjectsView';
import NotesView from '../components/dashboard/NotesView';
import TeachingView from '../components/dashboard/TeachingView';
import QuizzesView from '../components/dashboard/QuizzesView';
import FlashcardsView from '../components/dashboard/FlashcardsView';
import PlannerView from '../components/dashboard/PlannerView';
import AnalyticsView from '../components/dashboard/AnalyticsView';

export const DashboardPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Determine active view based on current path
  const path = location.pathname;

  let activeView = <DashboardOverview />;
  let title = 'Student Academic Workspace';

  if (path.includes('/dashboard/subjects')) {
    activeView = <SubjectsView />;
    title = 'My Subjects & Syllabi';
  } else if (path.includes('/dashboard/notes')) {
    activeView = <NotesView />;
    title = 'Smart Notes & Document Intelligence';
  } else if (path.includes('/dashboard/teaching')) {
    activeView = <TeachingView />;
    title = 'Personalized Socratic Teaching Mode';
  } else if (path.includes('/dashboard/quizzes')) {
    activeView = <QuizzesView />;
    title = 'University Exam Quizzes & Blueprints';
  } else if (path.includes('/dashboard/flashcards')) {
    activeView = <FlashcardsView />;
    title = 'Active Recall Flashcards';
  } else if (path.includes('/dashboard/planner')) {
    activeView = <PlannerView />;
    title = 'Intelligent Study Planner & Timetable';
  } else if (path.includes('/dashboard/analytics')) {
    activeView = <AnalyticsView />;
    title = 'Learning Intelligence & Progress Analytics';
  } else if (path.includes('/dashboard/settings')) {
    activeView = <SubjectsView />;
    title = 'Academic Settings & Profile';
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-slate-950 flex flex-col md:flex-row text-slate-800 dark:text-slate-100">
      {/* Responsive Sidebar */}
      <Sidebar isMobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen">
        <Topbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} title={title} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {activeView}
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
