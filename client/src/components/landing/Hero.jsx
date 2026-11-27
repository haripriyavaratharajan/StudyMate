import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  LayoutDashboard,
  ShieldCheck,
  Cpu,
  GraduationCap,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950 text-white">
      {/* Photographic Hero Background with High-End Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-library.png"
          alt="College student focused studying in modern university library"
          className="w-full h-full object-cover object-center scale-105 animate-fade-in"
        />
        {/* Multi-layered cinematic gradient overlays for optimal text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50" />
        <div className="absolute inset-0 bg-radial-at-c from-violet-900/20 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl space-y-8">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-violet-950/80 border border-violet-700/50 text-violet-200 text-xs font-semibold backdrop-blur-md shadow-lg shadow-violet-950/40">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="tracking-wide uppercase text-[11px] text-amber-300 font-bold">
              Autonomous Academic Agent
            </span>
            <span className="text-slate-400">•</span>
            <span>Powered by Local Ollama Llama 3.1</span>
          </div>

          {/* Main Powerful Headline */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.12]">
            YOUR LEARNING. <br />
            YOUR PACE. <br />
            <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-amber-300 bg-clip-text text-transparent">
              YOUR AI STUDY COMPANION.
            </span>
          </h1>

          {/* Product Description */}
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-normal">
            A premium personal academic study agent built for college students across all disciplines. Upload your course syllabi and lecture notes, practice with exam-style questions, and master tough concepts with a private, Socratic AI tutor.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <Link to="/tutor">
              <Button
                variant="amber"
                size="lg"
                icon={Sparkles}
                className="w-full sm:w-auto shadow-lg shadow-amber-600/25 hover:shadow-amber-500/35"
              >
                Launch AI Study Tutor
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button
                variant="secondary"
                size="lg"
                icon={LayoutDashboard}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-sm"
              >
                Enter Student Portal
              </Button>
            </Link>
          </div>

          {/* Core Trust & Architecture Highlights */}
          <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-800/80">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-950/60 border border-emerald-800/60 flex items-center justify-center text-emerald-400 shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="font-semibold text-white">100% On-Device Privacy</div>
                <div className="text-slate-400">Zero cloud data leaks</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-violet-950/60 border border-violet-800/60 flex items-center justify-center text-violet-400 shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="font-semibold text-white">All Disciplines</div>
                <div className="text-slate-400">Engineering, Arts, Business</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-950/60 border border-amber-800/60 flex items-center justify-center text-amber-400 shrink-0">
                <Cpu className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="font-semibold text-white">8 GB RAM Optimized</div>
                <div className="text-slate-400">Smooth local execution</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Gradient Fade */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-neutral-50 dark:from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;
