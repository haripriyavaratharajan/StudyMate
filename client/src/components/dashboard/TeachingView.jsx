import React, { useState, useEffect } from 'react';
import {
  BrainCircuit,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Send,
  FastForward,
} from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { startTeaching, respondTeaching, getCurrentTeachingSession } from '../../services/api';

export const TeachingView = () => {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState('Design & Analysis of Algorithms');
  const [unitNumber, setUnitNumber] = useState(1);
  const [studentAnswer, setStudentAnswer] = useState('');
  const [responding, setResponding] = useState(false);

  const loadCurrentSession = async () => {
    try {
      setLoading(true);
      const res = await getCurrentTeachingSession();
      if (res.success && res.data) {
        setSession(res.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCurrentSession();
  }, []);

  const handleStart = async () => {
    try {
      setLoading(true);
      const res = await startTeaching(selectedSubject, unitNumber);
      if (res.success) setSession(res.data);
    } catch (e) {
      alert('Could not start teaching session: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (action, answerText = null) => {
    if (!session) return;
    try {
      setResponding(true);
      const res = await respondTeaching({
        sessionId: session._id,
        action,
        answer: answerText || studentAnswer,
      });
      if (res.success) {
        setSession(res.data);
        setStudentAnswer('');
      }
    } catch (e) {
      alert('Failed: ' + e.message);
    } finally {
      setResponding(false);
    }
  };

  const currentStep = session?.steps?.[session.steps.length - 1];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white flex items-center gap-2">
            <BrainCircuit className="w-6 h-6 text-emerald-500" />
            Personalized Socratic Teaching Mode
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            One topic at a time. The AI explains, asks a comprehension check, and advances only when you understand.
          </p>
        </div>

        {/* Start new unit controls */}
        <div className="flex items-center gap-2">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="text-xs p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white"
          >
            <option value="Design & Analysis of Algorithms">Algorithms</option>
            <option value="Operating Systems & Concurrency">Operating Systems</option>
            <option value="Database Management Systems">DBMS</option>
          </select>
          <Button variant="primary" size="sm" onClick={handleStart} isLoading={loading}>
            Start Unit {unitNumber}
          </Button>
        </div>
      </div>

      {!session ? (
        <div className="p-12 text-center bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
          <BrainCircuit className="w-12 h-12 text-violet-500 mx-auto" />
          <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
            Ready for your interactive teaching session?
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            Select a subject above and click <strong>Start Unit</strong>. Study Mate will guide you through each syllabus topic step-by-step with real-world analogies.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Syllabus Curriculum Checklist (4 cols) */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                  {session.subjectName}
                </h4>
                <div className="text-[11px] text-slate-400">Unit {session.unitNumber} Syllabus</div>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-500">
                {session.currentTopicIndex + 1} / {session.topicsList.length}
              </span>
            </div>

            <div className="space-y-2">
              {session.topicsList.map((t, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl text-xs flex items-center justify-between transition-colors ${
                    t.status === 'completed'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60'
                      : t.status === 'current'
                      ? 'bg-violet-50 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300 border border-violet-300 dark:border-violet-700 font-bold shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-500'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px]">{idx + 1}.</span>
                    <span className="line-clamp-1">{t.title}</span>
                  </div>
                  {t.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Socratic Dialogue & Interaction (8 cols) */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
            {currentStep && (
              <div className="space-y-6">
                {/* Topic Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                      Step {session.currentTopicIndex + 1} of {session.topicsList.length}
                    </span>
                    <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
                      {currentStep.topicTitle}
                    </h3>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    icon={FastForward}
                    onClick={() => handleAction('skip')}
                    disabled={responding}
                  >
                    Skip Topic
                  </Button>
                </div>

                {/* Explanation Card */}
                <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-slate-900 text-sm leading-relaxed text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 space-y-3">
                  <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-2 text-xs">
                    <BookOpen className="w-4 h-4 text-violet-500" />
                    Concept Explanation
                  </div>
                  <div className="whitespace-pre-wrap">{currentStep.explanation}</div>
                </div>

                {/* Analogy / Example Card */}
                {currentStep.example && (
                  <div className="p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 text-xs sm:text-sm leading-relaxed text-amber-900 dark:text-amber-200 border border-amber-200/80 dark:border-amber-800/60 space-y-2">
                    <div className="font-bold flex items-center gap-2 text-amber-800 dark:text-amber-300 text-xs">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      Real-World Analogy
                    </div>
                    <p>{currentStep.example}</p>
                  </div>
                )}

                {/* Pedagogical Action Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAction('simplify')}
                    disabled={responding}
                    className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer font-medium"
                  >
                    💡 Simplify Language
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction('another_example')}
                    disabled={responding}
                    className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer font-medium"
                  >
                    🔄 Give Another Example
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction('more_detail')}
                    disabled={responding}
                    className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer font-medium"
                  >
                    📐 More Mathematical Detail
                  </button>
                </div>

                {/* Comprehension Check Box */}
                <div className="p-6 rounded-2xl bg-violet-50/70 dark:bg-violet-950/40 border-2 border-violet-300 dark:border-violet-700 space-y-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-violet-700 dark:text-violet-300">
                      <HelpCircle className="w-4 h-4" />
                      Understanding Checkpoint Question:
                    </div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {currentStep.checkQuestion}
                    </p>
                  </div>

                  {currentStep.evaluationFeedback ? (
                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-2">
                      <div className="font-bold text-emerald-600 dark:text-emerald-400">
                        Teacher Evaluation & Feedback:
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">
                        {currentStep.evaluationFeedback}
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleAction('submit_answer');
                      }}
                      className="space-y-3"
                    >
                      <textarea
                        rows={2}
                        value={studentAnswer}
                        onChange={(e) => setStudentAnswer(e.target.value)}
                        placeholder="Type your answer here to prove your understanding..."
                        className="w-full p-3 text-xs sm:text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                      <div className="flex justify-end">
                        <Button
                          type="submit"
                          variant="primary"
                          icon={Send}
                          disabled={!studentAnswer.trim() || responding}
                          isLoading={responding}
                        >
                          Check My Answer & Proceed
                        </Button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TeachingView;
