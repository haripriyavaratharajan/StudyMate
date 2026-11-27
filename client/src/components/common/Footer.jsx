import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ShieldCheck, Cpu, Heart, BookOpen, Sparkles } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand & Vision */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center text-white shadow-md shadow-violet-900/30">
                <GraduationCap className="w-5 h-5 text-amber-300" />
              </div>
              <span className="font-heading font-extrabold text-xl tracking-tight text-white">
                Study<span className="text-violet-400">Mate</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              The intelligent personal academic companion engineered for college students across all disciplines. Learn, practice, understand, and master your university coursework with private, local AI.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Ollama Llama 3.1 & nomic-embed Active</span>
              </div>
            </div>
          </div>

          {/* Academic Disciplines */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Disciplines Supported
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="hover:text-white transition-colors">Computer Science & IT</li>
              <li className="hover:text-white transition-colors">Electronics & Communication</li>
              <li className="hover:text-white transition-colors">Electrical & Electronics</li>
              <li className="hover:text-white transition-colors">Mechanical Engineering</li>
              <li className="hover:text-white transition-colors">Civil Engineering</li>
              <li className="hover:text-white transition-colors">AI & Data Science</li>
              <li className="hover:text-white transition-colors">Business & Management</li>
              <li className="hover:text-white transition-colors">Sciences & Humanities</li>
            </ul>
          </div>

          {/* Core Modules */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Core Modules
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/tutor" className="hover:text-white transition-colors">
                  AI Study Tutor
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Smart Notes Manager
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Personalized Teaching Mode
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Exam & Quiz Generator
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Spaced Revision Flashcards
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Intelligent Study Planner
                </Link>
              </li>
            </ul>
          </div>

          {/* Privacy & Architecture */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Privacy & Performance
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>100% Local Inference</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-300">
                <Cpu className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                <span>8 GB RAM Optimized</span>
              </li>
              <li className="text-slate-400 pt-1 leading-relaxed">
                Zero document uploads to third-party cloud LLMs. Your course notes, assignments, and questions stay strictly on your machine.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Study Mate. Built for serious college scholarship.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 transition-colors cursor-pointer">
              Academic Honor Code
            </span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">
              Privacy & Data Isolation
            </span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">
              Documentation
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
