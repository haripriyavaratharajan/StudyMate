import React from 'react';
import { Quote, Sparkles } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'Aditya R.',
      dept: 'B.Tech Electrical & Electronics (Semester 5)',
      topic: 'Power Systems & Control Theory',
      quote:
        'The ability to select "In-Depth" difficulty for Derivations of Stability Criteria made complex textbook chapters feel approachable. It cited my exact lecture PDF pages.',
    },
    {
      name: 'Sneha M.',
      dept: 'B.Tech Artificial Intelligence & Data Science (Semester 4)',
      topic: 'Probability & Deep Learning',
      quote:
        'Teaching Mode is what chatbots should have always been. It didn’t dump 5 pages of math at once; it explained the loss function, checked if I got it, and then gave me an intuitive code example.',
    },
    {
      name: 'Karthik S.',
      dept: 'B.E. Mechanical Engineering (Semester 6)',
      topic: 'Heat Transfer & Fluid Machinery',
      quote:
        'The 16-mark exam simulation helped me organize my descriptive answers with proper headings, assumptions, and key equations. Having it run 100% locally on my laptop means I can study without internet.',
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider">
            Student Workflows & Perspectives
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            How students study with Study Mate.
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            [Demo Personas: Illustrating real university study use cases across disciplines]
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-neutral-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between space-y-6 shadow-sm"
            >
              <div className="space-y-4">
                <Quote className="w-8 h-8 text-violet-400/60" />
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/70">
                <div className="font-bold text-slate-900 dark:text-white text-sm">
                  {item.name}
                </div>
                <div className="text-xs text-violet-600 dark:text-violet-400 font-medium mt-0.5">
                  {item.dept}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  Focus: {item.topic}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
