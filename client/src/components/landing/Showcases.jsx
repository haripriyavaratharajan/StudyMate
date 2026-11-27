import React, { useState } from 'react';
import {
  Sparkles,
  FileText,
  BrainCircuit,
  HelpCircle,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

export const Showcases = () => {
  const [activeTab, setActiveTab] = useState('tutor');

  const tabs = [
    { id: 'tutor', label: 'AI Study Tutor', icon: Sparkles },
    { id: 'notes', label: 'Document RAG & Citations', icon: FileText },
    { id: 'teaching', label: 'Personalized Teaching Mode', icon: BrainCircuit },
    { id: 'exam', label: 'Exam Pattern Quizzes', icon: HelpCircle },
  ];

  return (
    <section id="showcases" className="py-24 bg-neutral-100/60 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-950/80 text-violet-700 dark:text-violet-300 text-xs font-semibold uppercase tracking-wider">
            Interactive Product Preview
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Built for your toughest semester subjects.
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            See how Study Mate breaks down complex academic material with surgical clarity and source grounding.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-slate-950 dark:bg-violet-600 text-white shadow-md shadow-slate-950/15'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden p-6 sm:p-10">
          {activeTab === 'tutor' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  Adaptive AI Study Tutor
                </span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight">
                  Clear explanations at your exact level of difficulty.
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Switch between <strong>Simple</strong> (analogies and everyday concepts), <strong>Standard</strong> (college lecture depth), or <strong>In-Depth</strong> (mathematical derivations and exam edge cases).
                </p>
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Markdown formatting with clear equations & code</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Follow-up question suggestions for deeper retention</span>
                  </div>
                </div>
                <div className="pt-4">
                  <Link to="/tutor">
                    <Button variant="primary" icon={Sparkles}>
                      Try The AI Tutor Live
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Mock Chat Window */}
              <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-5 text-white font-sans border border-slate-800 space-y-4 shadow-inner">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    <span className="text-white font-semibold">Tutor Session: Operating Systems</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-violet-950 text-violet-300 border border-violet-800/80 font-mono text-[10px]">
                    DIFFICULTY: STANDARD
                  </span>
                </div>

                {/* User Message */}
                <div className="flex justify-end">
                  <div className="bg-violet-600 text-white px-4 py-2.5 rounded-2xl rounded-tr-sm text-sm max-w-[85%] shadow-sm">
                    How does virtual memory paging prevent external fragmentation?
                  </div>
                </div>

                {/* AI Assistant Message */}
                <div className="flex justify-start">
                  <div className="bg-slate-800/90 text-slate-200 p-4 rounded-2xl rounded-tl-sm text-xs sm:text-sm space-y-2.5 max-w-[95%] border border-slate-700/80">
                    <p className="leading-relaxed">
                      Virtual memory paging eliminates <strong>external fragmentation</strong> because physical memory (RAM) is allocated in fixed-size blocks called <strong>frames</strong>, matching logical memory <strong>pages</strong> (typically 4 KB).
                    </p>
                    <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 space-y-1.5">
                      <div className="font-semibold text-amber-300 text-xs">Why External Fragmentation Vanishes:</div>
                      <p className="text-xs text-slate-300">
                        Any free frame anywhere in physical memory can be mapped to any logical page via the Process Page Table. Contiguous physical allocation is never required.
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
                      <span>Exam Tip: Paging suffers from internal fragmentation only.</span>
                      <span className="text-emerald-400 font-mono">Verified • Llama 3.1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  RAG & Document Intelligence
                </span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight">
                  Answers backed by your exact professor's lecture slides.
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Never wonder whether the AI is hallucinating or referencing irrelevant internet articles. Study Mate searches your uploaded documents and displays the exact file name and page number.
                </p>
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Strict citation enforcement (No invented facts)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Supports PDF, DOCX, PPTX, and TXT files</span>
                  </div>
                </div>
              </div>

              {/* Mock RAG Card */}
              <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-200 dark:border-slate-800">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Retrieved Academic Chunks</span>
                  <span className="text-violet-600 dark:text-violet-400 font-medium">Cosine Similarity: 0.92</span>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-blue-500" />
                      EE301_Control_Systems_Unit2.pdf
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                      Page 42 • Section 3.2
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                    "Routh-Hurwitz Stability Criterion states that the number of roots of the polynomial with positive real parts is equal to the number of sign changes in the first column of the Routh array."
                  </p>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
                  <span>100% indexed locally via nomic-embed-text</span>
                  <span className="text-emerald-500 font-semibold">Zero third-party cloud uploads</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'teaching' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Socratic Pedagogy
                </span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight">
                  Teach me topic by topic. Verify before moving forward.
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Instead of generating a massive wall of text that is forgotten five minutes later, Teaching Mode acts like a patient private tutor: explaining one concept, providing an analogy, asking a checkpoint question, and verifying your mastery.
                </p>
              </div>

              {/* Mock Teaching Steps */}
              <div className="lg:col-span-7 space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-l-4 border-emerald-500 space-y-1">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Step 1: Core Concept Explained</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    "In Thermodynamics, the Second Law establishes that heat cannot spontaneously flow from a colder body to a hotter body."
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-l-4 border-amber-500 space-y-1">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Step 2: Real-World Analogy</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    "Think of entropy like a clean room: without continuous effort (work input), clutter increases naturally."
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-violet-50 dark:bg-violet-950/40 border-l-4 border-violet-500 space-y-1">
                  <div className="text-xs font-bold text-violet-900 dark:text-violet-300">Step 3: Comprehension Check</div>
                  <p className="text-xs text-violet-800 dark:text-violet-300">
                    "Question: If a refrigerator door is left open in a sealed insulated room, will the room cool down or heat up over time?"
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'exam' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  University Exam Blueprint
                </span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight">
                  Trained on university question paper patterns.
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Practice with genuine university question formats: 2-mark brief answers, 5-mark conceptual comparisons, and 16-mark comprehensive analytical blueprints.
                </p>
              </div>

              {/* Mock Exam Question */}
              <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-300 uppercase px-2.5 py-1 rounded bg-amber-100 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-800">
                    5-Mark Practice Question
                  </span>
                  <span className="text-xs text-slate-500">Unit 3: Database Management</span>
                </div>
                <div className="font-semibold text-slate-900 dark:text-white text-sm">
                  Differentiate between 2NF and 3NF with a concrete table decomposition example.
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-emerald-600 dark:text-emerald-400 font-bold">Key Evaluation Criteria:</div>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>2NF eliminates partial dependency (all non-prime attributes fully dependent on candidate key).</li>
                    <li>3NF eliminates transitive dependency (non-prime cannot depend on non-prime).</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Showcases;
