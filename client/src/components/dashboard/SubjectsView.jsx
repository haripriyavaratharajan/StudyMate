import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Trash2, Calendar, Award, ChevronRight, Layers, CheckCircle2 } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { getSubjects, createSubject, deleteSubject } from '../../services/api';

export const SubjectsView = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newName, setNewName] = useState('');
  const [newDept, setNewDept] = useState('Computer Science & Engineering');
  const [newExamDate, setNewExamDate] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getSubjects();
      if (res.success) setSubjects(res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newCode || !newName) return;

    await createSubject({
      code: newCode,
      name: newName,
      department: newDept,
      examDate: newExamDate || null,
      units: [
        {
          unitNumber: 1,
          title: 'Unit 1: Foundational Principles',
          topics: [{ topicName: 'Core Concept Introduction', completed: false }],
        },
      ],
    });

    setNewCode('');
    setNewName('');
    setNewExamDate('');
    setShowAddModal(false);
    loadData();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this subject and its unit syllabus?')) {
      await deleteSubject(id);
      loadData();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
            Semester Subjects & Syllabi
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Organize coursework units, topics, and exam timelines
          </p>
        </div>

        <Button variant="primary" icon={Plus} onClick={() => setShowAddModal(true)}>
          Add Subject
        </Button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-sm text-slate-500">Loading syllabus workspace...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjects.map((sub) => (
            <div
              key={sub._id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4 hover:border-violet-500/50 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300">
                      {sub.code}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{sub.semester}</span>
                  </div>
                  <button
                    onClick={() => handleDelete(sub._id)}
                    className="text-slate-400 hover:text-red-500 transition-colors p-1"
                    title="Delete subject"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-1">
                  {sub.name}
                </h3>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-4">{sub.department}</div>

                {/* Exam Date pill */}
                {sub.examDate && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-semibold mb-4">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" />
                    <span>Exam: {new Date(sub.examDate).toLocaleDateString()}</span>
                  </div>
                )}

                {/* Units List */}
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Syllabus Units ({sub.units?.length || 0})
                  </div>
                  {(sub.units || []).map((u, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs flex items-center justify-between"
                    >
                      <div className="font-medium text-slate-800 dark:text-slate-200">
                        Unit {u.unitNumber}: {u.title}
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {u.topics?.length || 0} topics
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
              Add New Academic Subject
            </h3>

            <form onSubmit={handleAdd} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Subject Code (e.g. CS501, ME302, EC401)
                </label>
                <input
                  type="text"
                  required
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  placeholder="CS501"
                  className="w-full mt-1 p-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Subject Name
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Design & Analysis of Algorithms"
                  className="w-full mt-1 p-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Academic Department
                </label>
                <input
                  type="text"
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                  placeholder="Computer Science & Engineering"
                  className="w-full mt-1 p-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Final Exam Date (Optional)
                </label>
                <input
                  type="date"
                  value={newExamDate}
                  onChange={(e) => setNewExamDate(e.target.value)}
                  className="w-full mt-1 p-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-violet-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Button variant="ghost" type="button" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit">
                  Save Subject
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectsView;
