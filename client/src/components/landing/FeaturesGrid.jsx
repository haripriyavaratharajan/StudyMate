import React from 'react';
import {
  BrainCircuit,
  FileText,
  Sparkles,
  HelpCircle,
  Layers,
  CalendarCheck,
  BarChart3,
  BookOpenCheck,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export const FeaturesGrid = () => {
  const features = [
    {
      id: 'tutor',
      icon: Sparkles,
      iconBg: 'bg-violet-100 dark:bg-violet-950/80 text-violet-600 dark:text-violet-400',
      badge: 'Interactive AI',
      title: 'AI Study Tutor',
      description:
        'Engage in deep, conceptual conversations tailored to your chosen difficulty (Simple, Standard, In-Depth). Get step-by-step derivations, analogies, and direct source references.',
      highlights: ['Adaptive difficulty toggle', 'Grounded source citations', 'Step-by-step derivations'],
    },
    {
      id: 'notes',
      icon: FileText,
      iconBg: 'bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400',
      badge: 'Multi-Format RAG',
      title: 'Smart Notes & Document Intelligence',
      description:
        'Upload PDFs, Word docs (DOC/DOCX), PowerPoint decks (PPT/PPTX), and text notes. Automatic text extraction and semantic chunking turn your files into a searchable knowledge base.',
      highlights: ['Local vector indexing', 'Page & slide citations', 'Zero cloud leakage'],
    },
    {
      id: 'teaching',
      icon: BrainCircuit,
      iconBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400',
      badge: 'Socratic Pedagogy',
      title: 'Personalized Teaching Mode',
      description:
        'Experience structured, unit-by-unit teaching. The AI breaks down complex syllabus topics, pauses to verify your comprehension with small checks, and advances only when you understand.',
      highlights: ['Unit-by-unit pacing', 'Interactive understanding checks', 'Clarification drills'],
    },
    {
      id: 'quizzes',
      icon: HelpCircle,
      iconBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400',
      badge: 'Exam Preparation',
      title: 'Exam Blueprint & Quiz Engine',
      description:
        'Generate rigorous quizzes directly from your uploaded materials. Practice standard university formats: 1-mark, 2-mark, 5-mark, 8-mark, and 16-mark descriptive questions.',
      highlights: ['Auto-evaluation & scoring', 'University mark tiers', 'Weak-topic diagnosis'],
    },
    {
      id: 'flashcards',
      icon: Layers,
      iconBg: 'bg-pink-100 dark:bg-pink-950/80 text-pink-600 dark:text-pink-400',
      badge: 'Active Recall',
      title: 'Smart Revision & Flashcards',
      description:
        'Master definitions, formulas, key dates, and theorems with interactive flashcards powered by spaced repetition algorithms to ensure long-term retention before exam day.',
      highlights: ['3-tier confidence rating', 'Formula & theorem decks', 'Spaced scheduling'],
    },
    {
      id: 'planner',
      icon: CalendarCheck,
      iconBg: 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400',
      badge: 'Intelligent Schedule',
      title: 'Realistic Study Planner',
      description:
        'Configure your exam deadlines, semester timetable, and available daily hours. The AI calculates an achievable daily study quota, preventing last-minute panic.',
      highlights: ['Exam countdown tracker', 'Unit-wise priority weighting', 'Daily study quota'],
    },
  ];

  return (
    <section id="features" className="py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider">
            Engineered For Serious Academics
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            More than a chatbot. <br />
            An autonomous academic system.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Every feature in Study Mate is intentionally designed around cognitive science principles: active recall, spaced repetition, Socratic inquiry, and structured syllabus progression.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                className="group p-8 rounded-2xl bg-neutral-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 hover:border-violet-500/50 dark:hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-900/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${feat.iconBg} shadow-sm group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-3">
                    {feat.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800/60 space-y-2">
                  {feat.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
