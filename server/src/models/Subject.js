import mongoose from 'mongoose';

const topicSchema = new mongoose.Schema({
  topicName: { type: String, required: true },
  completed: { type: Boolean, default: false },
  masteryScore: { type: Number, default: 0 },
});

const unitSchema = new mongoose.Schema({
  unitNumber: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  topics: [topicSchema],
});

const subjectSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    code: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    department: {
      type: String,
      default: 'General Engineering',
    },
    semester: {
      type: String,
      default: 'Semester 5',
    },
    examDate: {
      type: Date,
    },
    units: [unitSchema],
  },
  { timestamps: true }
);

export const Subject = mongoose.model('Subject', subjectSchema);
export default Subject;
