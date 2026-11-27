import React from 'react';
import {
  Code,
  Cpu,
  Zap,
  Cog,
  Building2,
  Brain,
  TrendingUp,
  FlaskConical,
  GraduationCap,
} from 'lucide-react';

export const AcademicDisciplines = () => {
  const departments = [
    {
      name: 'Computer Science & IT',
      icon: Code,
      color: 'from-blue-600 to-cyan-500',
      courses: 'Data Structures, OS, Algorithms, DBMS, Computer Networks, Compilers',
    },
    {
      name: 'Electronics & Communication',
      icon: Cpu,
      color: 'from-violet-600 to-purple-500',
      courses: 'Signals & Systems, Digital Signal Processing, VLSI Design, Embedded Systems',
    },
    {
      name: 'Electrical & Electronics',
      icon: Zap,
      color: 'from-amber-500 to-yellow-500',
      courses: 'Electrical Machines, Power Systems, Control Theory, Power Electronics',
    },
    {
      name: 'Mechanical Engineering',
      icon: Cog,
      color: 'from-orange-600 to-red-500',
      courses: 'Thermodynamics, Fluid Mechanics, Kinematics, Heat Transfer, CAD/CAM',
    },
    {
      name: 'Civil Engineering',
      icon: Building2,
      color: 'from-emerald-600 to-teal-500',
      courses: 'Structural Analysis, Geotechnical Engg, Surveying, Concrete Technology',
    },
    {
      name: 'AI & Data Science',
      icon: Brain,
      color: 'from-pink-600 to-rose-500',
      courses: 'Machine Learning, Deep Learning, Probability & Statistics, Big Data',
    },
    {
      name: 'Business & Management',
      icon: TrendingUp,
      color: 'from-indigo-600 to-blue-500',
      courses: 'Financial Accounting, Managerial Economics, Marketing, Operations, Strategy',
    },
    {
      name: 'Sciences & Humanities',
      icon: FlaskConical,
      color: 'from-teal-600 to-cyan-500',
      courses: 'Engineering Physics, Applied Chemistry, Calculus, Discrete Math, Psychology',
    },
  ];

  return (
    <section id="disciplines" className="py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider">
            Universal College Architecture
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Tailored for every department in your institution.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Study Mate does not discriminate by major. Whether you are solving differential equations, analyzing structural loads, debugging code, or writing a management case analysis, the AI tutor adapts to your exact curriculum.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept, index) => {
            const Icon = dept.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-2xl bg-neutral-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-lg transition-all duration-200 group flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${dept.color} flex items-center justify-center text-white shadow-md mb-4 group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {dept.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {dept.courses}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                  <span>Custom Syllabus Ready</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-500"></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AcademicDisciplines;
