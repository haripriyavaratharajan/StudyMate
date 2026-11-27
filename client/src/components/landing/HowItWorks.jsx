import React from 'react';
import { UserCheck, UploadCloud, BrainCircuit, Trophy } from 'lucide-react';

export const HowItWorks = () => {
  const steps = [
    {
      step: '01',
      icon: UserCheck,
      title: 'Configure Your Academic Context',
      description:
        'Select your college, department, degree, and semester. Add your semester subjects and upcoming exam dates to create your personalized workspace.',
    },
    {
      step: '02',
      icon: UploadCloud,
      title: 'Upload Coursework & Notes',
      description:
        'Drag and drop your professor’s PPT slides, textbook chapters, past question papers, or PDF notes. Local vector embeddings index your material without cloud exposure.',
    },
    {
      step: '03',
      icon: BrainCircuit,
      title: 'Learn Topic-by-Topic with AI',
      description:
        'Switch to Teaching Mode to learn structured syllabus units or use the AI Study Tutor for real-time explanations, code walkthroughs, and conceptual derivations.',
    },
    {
      step: '04',
      icon: Trophy,
      title: 'Practice Exams & Retain Forever',
      description:
        'Test yourself with 2-mark and 16-mark university format exams. Strengthen weak spots through spaced-repetition flashcard drills.',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-neutral-100/70 dark:bg-slate-900/60 border-t border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-950/80 text-violet-700 dark:text-violet-300 text-xs font-semibold uppercase tracking-wider">
            Structured Learning Pipeline
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            How Study Mate powers your academic journey.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            From initial semester registration to final university exams, here is how the AI study companion supports you at every milestone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-black text-violet-600 dark:text-violet-400">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/60 flex items-center justify-center text-violet-600 dark:text-violet-400">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
