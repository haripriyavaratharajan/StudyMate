import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Clock,
  HelpCircle,
  Layers,
  Sparkles,
  Calendar,
  ArrowRight,
  TrendingUp,
  FileText,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';

export const DashboardOverview = () => {
  const stats = [
    {
      title: 'Active Subjects',
      value: '5',
      subtext: 'Semester 5 Curriculum',
      icon: BookOpen,
      color: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    },
    {
      title: 'Study Time Logged',
      value: '18.5 hrs',
      subtext: '+3.2 hrs from last week',
      icon: Clock,
      color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    },
    {
      title: 'Quiz Mastery',
      value: '84%',
      subtext: 'Across 12 practice attempts',
      icon: HelpCircle,
      color: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    },
    {
      title: 'Revision Due',
      value: '14 cards',
      subtext: 'Spaced repetition queue',
      icon: Layers,
      color: 'bg-pink-50 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300 border-pink-200 dark:border-pink-800',
    },
  ];

  const subjects = [
    {
      code: 'CS501',
      name: 'Design & Analysis of Algorithms',
      units: '5 Units • 14 Notes Uploaded',
      examInDays: 12,
      progress: 78,
      status: 'On Track',
    },
    {
      code: 'CS502',
      name: 'Operating Systems & Concurrency',
      units: '4 Units • 9 Notes Uploaded',
      examInDays: 18,
      progress: 65,
      status: 'Needs Revision',
    },
    {
      code: 'CS503',
      name: 'Database Management Systems',
      units: '5 Units • 12 Notes Uploaded',
      examInDays: 24,
      progress: 88,
      status: 'Mastered',
    },
    {
      code: 'CS504',
      name: 'Theory of Computation',
      units: '4 Units • 8 Notes Uploaded',
      examInDays: 28,
      progress: 52,
      status: 'Priority Focus',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-violet-950 p-6 sm:p-8 text-white shadow-xl border border-slate-800">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-900/60 border border-violet-700/60 text-violet-200 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Academic Workspace • Semester 5</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
            Welcome back, Hari Priya!
          </h2>

          <p className="text-sm text-slate-300 leading-relaxed">
            Your next university examination is in <strong>12 days</strong> (Design & Analysis of Algorithms). You have <strong>3 weak topics</strong> detected in Dynamic Programming.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link to="/tutor">
              <Button variant="amber" size="sm" icon={Sparkles}>
                Ask AI Tutor: Clarify DP Memoization
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="secondary" size="sm" className="bg-white/10 hover:bg-white/20 text-white border-white/20">
                View Study Plan
              </Button>
            </Link>
          </div>
        </div>

        {/* Subtle decorative background glow */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial-at-c from-violet-600/20 to-transparent pointer-events-none" />
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm flex items-start justify-between"
            >
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {s.title}
                </span>
                <div className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                  {s.value}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {s.subtext}
                </div>
              </div>

              <div className={`p-2.5 rounded-xl border ${s.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Subjects & AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: My Subjects Workspace (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                Semester Subjects Workspace
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage notes, syllabi, and practice exams by subject
              </p>
            </div>
            <Link to="/dashboard">
              <Button variant="outline" size="sm">
                + Add Subject
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            {subjects.map((sub, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-violet-500/40 shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/60 px-2 py-0.5 rounded">
                      {sub.code}
                    </span>
                    <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                      {sub.name}
                    </h4>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {sub.units} • Exam in{' '}
                    <strong className="text-amber-600 dark:text-amber-400">
                      {sub.examInDays} days
                    </strong>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full sm:w-64 pt-2">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-1">
                      <span>Syllabus Covered</span>
                      <span>{sub.progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-violet-600"
                        style={{ width: `${sub.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 sm:pt-0">
                  <Link to="/tutor">
                    <Button variant="secondary" size="sm" icon={Sparkles}>
                      Study Unit
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" icon={FileText}>
                    Notes
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: AI Study Insights & Actions (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* AI Recommended Next Action */}
          <div className="p-6 rounded-2xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800/60 space-y-4">
            <div className="flex items-center gap-2 text-violet-700 dark:text-violet-300">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold uppercase tracking-wider">
                AI Next Best Action
              </span>
            </div>

            <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white">
              Dynamic Programming: Memoization vs Tabulation
            </h4>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Based on your last quiz mistake in question #4, Study Mate suggests a 10-minute targeted review before tomorrow’s schedule.
            </p>

            <Link to="/tutor">
              <Button variant="primary" size="sm" className="w-full justify-center" icon={Sparkles}>
                Start 10-Min Review
              </Button>
            </Link>
          </div>

          {/* Quick AI Question Box */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              Quick Academic Lookup
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ask anything directly to your local Llama 3.1 engine.
            </p>
            <div className="space-y-2">
              <Link to="/tutor">
                <div className="w-full text-left px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 hover:border-violet-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors cursor-pointer">
                  Type a concept or syllabus query...
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
