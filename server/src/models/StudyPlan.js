import mongoose from 'mongoose';

const studyTaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subjectName: { type: String, required: true },
  unitNumber: { type: Number, default: 1 },
  estimatedMinutes: { type: Number, default: 45 },
  scheduledDate: { type: Date, required: true },
  completed: { type: Boolean, default: false },
  priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
  taskType: {
    type: String,
    enum: ['study', 'revision', 'practice_quiz', 'past_paper'],
    default: 'study',
  },
});

const studyPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      default: 'Semester Examination Preparation Plan',
    },
    targetExamDate: {
      type: Date,
    },
    dailyStudyQuotaHours: {
      type: Number,
      default: 3,
    },
    tasks: [studyTaskSchema],
  },
  { timestamps: true }
);

export const StudyPlan = mongoose.model('StudyPlan', studyPlanSchema);
export default StudyPlan;
