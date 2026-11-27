import React, { useState, useEffect } from 'react';
import { CalendarCheck, Sparkles, Clock, CheckCircle2, Circle, AlertCircle, Plus } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { getPlanner, generatePlan, toggleTask } from '../../services/api';

export const PlannerView = () => {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [dailyHours, setDailyHours] = useState(3);
  const [targetDays, setTargetDays] = useState(14);

  const loadPlan = async () => {
    try {
      setLoading(true);
      const res = await getPlanner();
      if (res.success && res.data) setPlan(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlan();
  }, []);

  const handleToggle = async (taskId) => {
    try {
      await toggleTask(taskId);
      loadPlan();
    } catch (e) {
      console.error(e);
    }
  };

  const handleGenerate = async () => {
    try {
      setGenerating(true);
      const res = await generatePlan({ dailyHours, targetDays });
      if (res.success) setPlan(res.data);
    } catch (e) {
      alert('Plan generation failed: ' + e.message);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white flex items-center gap-2">
            <CalendarCheck className="w-6 h-6 text-indigo-500" />
            Intelligent Study Planner & Exam Schedule
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            AI-calculated realistic daily quotas based on your exam deadlines and uncompleted topics.
          </p>
        </div>

        <Button variant="primary" icon={Sparkles} onClick={handleGenerate} isLoading={generating}>
          Regenerate Realistic Schedule
        </Button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-sm text-slate-500">Loading study schedule...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Summary & Daily Quota Card (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-gradient-to-tr from-slate-950 to-indigo-950 text-white border border-slate-800 shadow-xl space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Exam Countdown
              </span>
              <div className="text-4xl font-extrabold font-heading text-white">
                12 Days Left
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Design & Analysis of Algorithms Midterm. Required daily study pace: <strong>3.0 hrs/day</strong>.
              </p>
              <div className="pt-2 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                <span>Completed Tasks</span>
                <span className="font-bold text-white font-mono">
                  {plan?.tasks?.filter((t) => t.completed).length || 0} / {plan?.tasks?.length || 0}
                </span>
              </div>
            </div>

            {/* Timetable Configuration */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                Adjust Availability
              </h4>
              <div>
                <label className="text-xs text-slate-600 dark:text-slate-400">
                  Daily Study Quota ({dailyHours} hours)
                </label>
                <input
                  type="range"
                  min={1}
                  max={6}
                  value={dailyHours}
                  onChange={(e) => setDailyHours(Number(e.target.value))}
                  className="w-full mt-1 accent-violet-600 cursor-pointer"
                />
              </div>

              <div>
                <label className="text-xs text-slate-600 dark:text-slate-400">
                  Target Days to Examination ({targetDays} days)
                </label>
                <input
                  type="range"
                  min={7}
                  max={30}
                  value={targetDays}
                  onChange={(e) => setTargetDays(Number(e.target.value))}
                  className="w-full mt-1 accent-violet-600 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Right: Daily Tasks Checklist (8 cols) */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
            <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
              Daily Action Plan
            </h3>

            <div className="space-y-3">
              {(plan?.tasks || []).map((task) => (
                <div
                  key={task._id}
                  onClick={() => handleToggle(task._id)}
                  className={`p-4 rounded-2xl border text-xs sm:text-sm flex items-center justify-between gap-4 cursor-pointer transition-all ${
                    task.completed
                      ? 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-400 line-through'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-violet-500 text-slate-800 dark:text-slate-200 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600 shrink-0" />
                    )}
                    <div>
                      <div className="font-semibold">{task.title}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {task.subjectName} • {task.estimatedMinutes} mins
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      task.priority === 'high'
                        ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {task.priority} Priority
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlannerView;
