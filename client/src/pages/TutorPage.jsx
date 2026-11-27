import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowLeft, LayoutDashboard, Sparkles } from 'lucide-react';
import AITutorChat from '../components/tutor/AITutorChat';
import Button from '../components/common/Button';

export const TutorPage = () => {
  return (
    <div className="h-screen flex flex-col bg-neutral-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      {/* Top Academic Header */}
      <header className="h-16 shrink-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Return to Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>

          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-white shadow-sm">
              <GraduationCap className="w-4 h-4 text-amber-300" />
            </div>
            <span className="font-heading font-extrabold text-base text-slate-900 dark:text-white">
              Study<span className="text-violet-600 dark:text-violet-400">Mate</span>
            </span>
          </Link>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 hidden sm:inline-block">
            AI Study Tutor Studio
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/dashboard">
            <Button variant="secondary" size="sm" icon={LayoutDashboard}>
              Dashboard
            </Button>
          </Link>
        </div>
      </header>

      {/* Fullscreen Chat Canvas */}
      <main className="flex-1 p-3 sm:p-5 max-w-6xl mx-auto w-full overflow-hidden">
        <AITutorChat />
      </main>
    </div>
  );
};

export default TutorPage;
