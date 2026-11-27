import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  Award,
  AlertTriangle,
  Sparkles,
  BookOpen,
  Layers,
  Clock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { getAnalytics } from '../../services/api';

export const AnalyticsView = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await getAnalytics();
        if (res.success && res.data) setData(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-violet-500" />
          Learning Intelligence & Progress Analytics
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Track genuine study hours, quiz mastery percentages, diagnosed weak topics, and AI-recommended actions.
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-sm text-slate-500">Loading learning analytics...</div>
      ) : (
        <div className="space-y-8">
          {/* Key Metric Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs font-semibold text-slate-400 uppercase">
                Active Subjects
              </span>
              <div className="text-2xl font-black font-heading text-slate-900 dark:text-white">
                {data?.activeSubjects || 5}
              </div>
              <div className="text-[11px] text-emerald-500 font-semibold">Semester 5 Curricula</div>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs font-semibold text-slate-400 uppercase">
                Quiz Mastery Score
              </span>
              <div className="text-2xl font-black font-heading text-violet-600 dark:text-violet-400">
                {data?.quizMasteryPercentage || 84}%
              </div>
              <div className="text-[11px] text-slate-400">Across {data?.quizAttemptsCount || 6} attempts</div>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs font-semibold text-slate-400 uppercase">
                Indexed Lecture Documents
              </span>
              <div className="text-2xl font-black font-heading text-slate-900 dark:text-white">
                {data?.totalNotesUploaded || 3}
              </div>
              <div className="text-[11px] text-blue-500 font-semibold">RAG Vectors Grounded</div>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs font-semibold text-slate-400 uppercase">
                Flashcards Mastered
              </span>
              <div className="text-2xl font-black font-heading text-pink-600 dark:text-pink-400">
                {data?.flashcardStats?.mastered || 8} / {data?.flashcardStats?.total || 14}
              </div>
              <div className="text-[11px] text-slate-400">Active Recall Retention</div>
            </div>
          </div>

          {/* Chart & Diagnostics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Weekly Study Hours Bar Chart (8 cols) */}
            <div className="lg:col-span-8 p-6 rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                    Weekly Study Hours (Actual vs Target)
                  </h3>
                  <p className="text-xs text-slate-400">Hours logged per day across all semester subjects</p>
                </div>
              </div>

              <div className="h-64 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.studyHoursTrend || []}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="hours" fill="#7c3aed" radius={[6, 6, 0, 0]} name="Logged Hours" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Diagnosed Weak Topics & Action Card (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 rounded-3xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 space-y-4">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  <span className="font-bold text-xs uppercase tracking-wider">
                    Weak Topics Diagnosed
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Identified from missed quiz questions & low recall confidence ratings:
                </p>

                <div className="space-y-2">
                  {(data?.weakTopics || [
                    'Dynamic Programming (0/1 Knapsack)',
                    'Page Replacement (Belady Anomaly)',
                    'BCNF Lossless Decomposition',
                  ]).map((t, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-amber-800/80 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between"
                    >
                      <span>{t}</span>
                      <span className="text-[10px] text-amber-600 font-bold">Needs Review</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Next Action */}
              <div className="p-6 rounded-3xl bg-violet-600 text-white shadow-lg shadow-violet-900/20 space-y-3">
                <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" /> AI Next Best Action
                </div>
                <h4 className="font-heading font-extrabold text-base">
                  {data?.aiRecommendation?.focusTopic || 'Memoization vs Tabulation'}
                </h4>
                <p className="text-xs text-violet-100 leading-relaxed">
                  {data?.aiRecommendation?.reason || 'Detected gap in recent practice evaluation.'}
                </p>
                <div className="pt-2 text-xs font-semibold text-amber-300">
                  Target: {data?.aiRecommendation?.recommendedAction || '15-min Socratic Drill'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsView;
