import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  GraduationCap,
  Sparkles,
  LayoutDashboard,
  BookOpen,
  FileText,
  BrainCircuit,
  HelpCircle,
  Layers,
  CalendarCheck,
  BarChart3,
  Settings,
  Cpu,
  User,
  ArrowLeft,
} from 'lucide-react';

export const Sidebar = ({ isMobileOpen, onClose }) => {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'AI Study Tutor', href: '/tutor', icon: Sparkles, highlight: true },
    { name: 'My Subjects', href: '/dashboard/subjects', icon: BookOpen },
    { name: 'Smart Notes', href: '/dashboard/notes', icon: FileText },
    { name: 'Teaching Mode', href: '/dashboard/teaching', icon: BrainCircuit },
    { name: 'Quizzes & Exams', href: '/dashboard/quizzes', icon: HelpCircle },
    { name: 'Flashcards', href: '/dashboard/flashcards', icon: Layers },
    { name: 'Study Planner', href: '/dashboard/planner', icon: CalendarCheck },
    { name: 'Progress & Analytics', href: '/dashboard/analytics', icon: BarChart3 },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-transform duration-200 md:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Logo & Back to Home */}
          <div className="p-5 border-b border-slate-200/80 dark:border-slate-800/80">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center text-white shadow-md shadow-violet-900/20 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-lg text-slate-950 dark:text-white">
                  Study<span className="text-violet-600 dark:text-violet-400">Mate</span>
                </span>
                <div className="text-[10px] font-semibold tracking-wider uppercase text-slate-400">
                  Student Portal
                </div>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-230px)]">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200/80 dark:border-violet-800/60'
                      : item.highlight
                      ? 'text-violet-600 dark:text-violet-400 hover:bg-violet-50/50 dark:hover:bg-slate-900 font-bold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-violet-600 dark:text-violet-400' : 'text-slate-400'
                    }`}
                  />
                  <span>{item.name}</span>
                  {item.highlight && (
                    <span className="ml-auto px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      AI
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Student Profile & Local AI Health */}
        <div className="p-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-3">
          {/* Local AI status indicator */}
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">Local Llama 3.1</span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">8 GB Safe</span>
          </div>

          {/* Student Profile Quick View */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-slate-900 dark:bg-violet-800 text-white flex items-center justify-center font-bold text-xs shrink-0">
              HP
            </div>
            <div className="overflow-hidden">
              <div className="font-bold text-xs text-slate-900 dark:text-white truncate">
                Hari Priya
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Engineering • Sem 5
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
