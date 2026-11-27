import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  questionType: {
    type: String,
    enum: ['mcq', 'short_answer', 'true_false', 'descriptive'],
    default: 'mcq',
  },
  options: [{ type: String }],
  correctAnswer: { type: String, required: true },
  explanation: { type: String, required: true },
  marks: { type: Number, default: 2 },
  topic: { type: String, default: 'Core Theory' },
});

const quizSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    subjectName: {
      type: String,
      required: true,
    },
    unitNumber: {
      type: Number,
      default: 1,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },
    markFormat: {
      type: String,
      enum: ['1-mark', '2-mark', '5-mark', '8-mark', '16-mark'],
      default: '2-mark',
    },
    questions: [questionSchema],
    totalMarks: {
      type: Number,
      default: 10,
    },
  },
  { timestamps: true }
);

export const Quiz = mongoose.model('Quiz', quizSchema);
export default Quiz;
