import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  GraduationCap,
  Sparkles,
  Menu,
  X,
  Compass,
  BookOpen,
  BrainCircuit,
  LayoutDashboard,
  UserCheck,
} from 'lucide-react';
import Button from './Button';
import AuthModal from './AuthModal';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Disciplines', href: '#disciplines' },
    { label: 'AI Tutor', href: '/tutor' },
    { label: 'Showcases', href: '#showcases' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'FAQ', href: '#faq' },
  ];

  const isHome = location.pathname === '/';

  return (
    <>
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/85 dark:bg-slate-950/85 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-slate-950 via-slate-900 to-violet-900 dark:from-violet-600 dark:to-indigo-500 flex items-center justify-center text-white shadow-md shadow-violet-900/10 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-6 h-6 text-amber-400 dark:text-amber-300" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-heading font-extrabold text-xl tracking-tight text-slate-950 dark:text-white">
                    Study<span className="text-violet-600 dark:text-violet-400">Mate</span>
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded bg-violet-100 text-violet-700 dark:bg-violet-950/80 dark:text-violet-300">
                    AI
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tracking-tight">
                  Academic Companion
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
              {navLinks.map((link) => {
                if (link.href.startsWith('#')) {
                  return (
                    <a
                      key={link.label}
                      href={isHome ? link.href : `/${link.href}`}
                      className="hover:text-slate-950 dark:hover:text-white transition-colors py-1"
                    >
                      {link.label}
                    </a>
                  );
                }
                return (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`hover:text-slate-950 dark:hover:text-white transition-colors py-1 ${
                      location.pathname === link.href
                        ? 'text-violet-600 dark:text-violet-400 font-semibold'
                        : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 px-3 py-2 cursor-pointer"
              >
                Sign In
              </button>
              <Link to="/tutor">
                <Button variant="ghost" size="sm" icon={Sparkles}>
                  AI Tutor
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="primary" size="sm" icon={LayoutDashboard}>
                  Student Portal
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="text-xs font-bold text-violet-600 px-2 py-1"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg focus:outline-none"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 pt-3 pb-6 space-y-3">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href.startsWith('#') && !isHome ? `/${link.href}` : link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
              <Link to="/tutor" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="secondary" className="w-full justify-center" icon={Sparkles}>
                  Open AI Study Tutor
                </Button>
              </Link>
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" className="w-full justify-center" icon={LayoutDashboard}>
                  Student Portal
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
};

export default Navbar;
