import React from 'react';
import { Menu, Sparkles, Home, BookOpen, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

export const Topbar = ({ onToggleSidebar, title = 'Academic Dashboard' }) => {
  return (
    <header className="sticky top-0 z-30 h-16 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-6 flex items-center justify-between transition-colors">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg focus:outline-none"
          aria-label="Toggle navigation drawer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="font-heading font-bold text-lg text-slate-900 dark:text-white tracking-tight">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <Link to="/">
          <Button variant="ghost" size="sm" icon={Home} className="hidden sm:inline-flex">
            Landing Page
          </Button>
        </Link>
        <Link to="/tutor">
          <Button variant="amber" size="sm" icon={Sparkles}>
            AI Study Tutor
          </Button>
        </Link>
      </div>
    </header>
  );
};

export default Topbar;
