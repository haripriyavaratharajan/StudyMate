import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  Sparkles,
  Award,
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { generateQuiz, submitQuiz, getQuizzes } from '../../services/api';

export const QuizzesView = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Generation options
  const [subjectName, setSubjectName] = useState('Design & Analysis of Algorithms');
  const [markFormat, setMarkFormat] = useState('2-mark');
  const [difficulty, setDifficulty] = useState('medium');

  const loadData = async () => {
    try {
      const res = await getQuizzes();
      if (res.success && res.data) {
        setQuizzes(res.data.quizzes || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setQuizResult(null);
      setSelectedAnswers({});
      const res = await generateQuiz({
        subjectName,
        markFormat,
        difficulty,
        questionCount: 4,
      });

      if (res.success) {
        setActiveQuiz(res.data);
      }
    } catch (e) {
      alert('Quiz generation error: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (qIdx, option) => {
    if (quizResult) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: option }));
  };

  const handleSubmit = async () => {
    if (!activeQuiz) return;
    try {
      setSubmitting(true);
      const res = await submitQuiz(activeQuiz._id, selectedAnswers);
      if (res.success) {
        setQuizResult(res.data);
        loadData();
      }
    } catch (e) {
      alert('Error submitting quiz: ' + e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-amber-500" />
          University Exam Blueprint & Quiz Engine
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Practice standard university exam patterns (1-mark, 2-mark, 5-mark, 8-mark, 16-mark) with instant AI evaluation and weak-topic diagnosis.
        </p>
      </div>

      {/* Generator Configuration Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-violet-500" />
          Configure Practice Assessment
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Subject</label>
            <select
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              className="mt-1 w-full p-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
            >
              <option value="Design & Analysis of Algorithms">Algorithms (CS501)</option>
              <option value="Operating Systems & Concurrency">Operating Systems (CS502)</option>
              <option value="Database Management Systems">DBMS (CS503)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Exam Mark Tier
            </label>
            <select
              value={markFormat}
              onChange={(e) => setMarkFormat(e.target.value)}
              className="mt-1 w-full p-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
            >
              <option value="1-mark">1-Mark (Objective / Short)</option>
              <option value="2-mark">2-Mark (Standard Conceptual)</option>
              <option value="5-mark">5-Mark (Analytical / Comparison)</option>
              <option value="8-mark">8-Mark (Comprehensive Problem)</option>
              <option value="16-mark">16-Mark (Full University Question)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="mt-1 w-full p-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
            >
              <option value="easy">Easy (Fundamentals)</option>
              <option value="medium">Medium (Standard Exam)</option>
              <option value="hard">Hard (Challenging / Edge Cases)</option>
            </select>
          </div>

          <div>
            <Button
              variant="amber"
              className="w-full justify-center"
              onClick={handleGenerate}
              isLoading={loading}
            >
              Generate Exam Blueprint
            </Button>
          </div>
        </div>
      </div>

      {/* Active Quiz Test Taking Area */}
      {activeQuiz && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
                {activeQuiz.title}
              </h3>
              <div className="text-xs text-slate-500">
                {activeQuiz.subjectName} • {activeQuiz.markFormat} Format • Total Marks:{' '}
                {activeQuiz.totalMarks}
              </div>
            </div>

            {quizResult && (
              <div className="text-right">
                <div className="text-2xl font-black font-heading text-emerald-600 dark:text-emerald-400">
                  {quizResult.scoreObtained} / {quizResult.totalMarks}
                </div>
                <div className="text-[11px] font-bold text-slate-400">
                  {quizResult.percentage}% Score
                </div>
              </div>
            )}
          </div>

          {/* Weak Topics Warning Banner */}
          {quizResult && quizResult.weakTopics?.length > 0 && (
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-900 dark:text-amber-200 space-y-1">
                <strong>Weak Topics Diagnosed from this Attempt:</strong>
                <div className="flex flex-wrap gap-2 pt-1">
                  {quizResult.weakTopics.map((wt, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-300 font-semibold text-[11px]"
                    >
                      {wt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Questions List */}
          <div className="space-y-6">
            {activeQuiz.questions.map((q, idx) => {
              const selected = selectedAnswers[idx];
              const resultDetail = quizResult?.userAnswers?.find((a) => a.questionIndex === idx);

              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                      Q{idx + 1}. {q.questionText}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0">
                      [{q.marks || 2} MARKS]
                    </span>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {(q.options || []).map((opt, oIdx) => {
                      const isChosen = selected === opt;
                      let optClass =
                        'p-3 rounded-xl border text-xs cursor-pointer font-medium transition-all text-left ';

                      if (quizResult) {
                        if (opt === q.correctAnswer) {
                          optClass += 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-bold';
                        } else if (isChosen && !resultDetail?.isCorrect) {
                          optClass += 'bg-red-50 dark:bg-red-950/60 border-red-500 text-red-800 dark:text-red-300 line-through';
                        } else {
                          optClass += 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500';
                        }
                      } else {
                        optClass += isChosen
                          ? 'bg-violet-600 text-white border-violet-600 shadow-sm'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-violet-400';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleOptionSelect(idx, opt)}
                          className={optClass}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback on result */}
                  {resultDetail && (
                    <div className="pt-2 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-800">
                      <strong>Explanation:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Submit Action */}
          {!quizResult && (
            <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button
                variant="primary"
                onClick={handleSubmit}
                isLoading={submitting}
                disabled={submitting}
              >
                Submit Exam for Auto-Evaluation
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QuizzesView;
