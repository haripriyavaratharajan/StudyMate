import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'How does Study Mate run AI completely locally without internet or cloud subscriptions?',
      a: 'Study Mate integrates directly with Ollama running on your machine (http://localhost:11434). It uses Meta’s Llama 3.1 8B parameter model for reasoning, teaching, and question evaluation, alongside nomic-embed-text for vector embeddings. Your files, prompts, and notes never leave your personal computer.',
    },
    {
      q: 'Will Study Mate run smoothly on an 8 GB RAM laptop?',
      a: 'Yes! The entire application architecture is explicitly tuned for 8 GB RAM machines. We load single models sequentially, limit context windows to efficient chunk batches (2048–4096 tokens), stream LLM responses to prevent memory buffering, and keep the Node.js/Express backend lean.',
    },
    {
      q: 'Is Study Mate only for Computer Science and IT students?',
      a: 'Not at all. Study Mate is designed from the ground up as a universal college platform. It natively supports Mechanical, Civil, Electrical (EEE), Electronics (ECE), AI & Data Science, Business Administration & Management, Pure Sciences, and Arts. You can create custom subjects and units for any university syllabus.',
    },
    {
      q: 'What types of lecture notes and files can I upload?',
      a: 'You can upload PDFs (lecture slides, textbook chapters, university syllabi), Microsoft Word files (.doc, .docx), PowerPoint presentations (.ppt, .pptx), and plain text (.txt). Study Mate extracts text, preserves page and slide numbers, and creates searchable vector embeddings.',
    },
    {
      q: 'How does Teaching Mode differ from a standard chatbot?',
      a: 'Standard chatbots dump answers in single massive responses. Teaching Mode acts like a university tutor: it presents a topic in digestible pieces, gives an intuitive analogy, pauses to ask you a comprehension checkpoint question, evaluates your answer, and only advances to the next syllabus topic once you demonstrate understanding.',
    },
    {
      q: 'How does the Quiz Engine simulate university examinations?',
      a: 'You can generate practice assessments mapped to standard college mark tiers: 1-mark objective questions, 2-mark brief conceptual checks, 5-mark comparisons, 8-mark problem solving, and 16-mark comprehensive analytical blueprints. Answers are evaluated with constructive rubrics and feedback.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-neutral-100/60 dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-950/80 text-violet-700 dark:text-violet-300 text-xs font-semibold uppercase tracking-wider">
            Clear Answers
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Everything you need to know about Study Mate’s architecture, local AI, and academic capabilities.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-violet-100 dark:bg-violet-900/60 text-violet-700 dark:text-violet-300 rotate-180'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-900">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
