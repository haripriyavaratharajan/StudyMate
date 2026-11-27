import mongoose from 'mongoose';

const teachingStepSchema = new mongoose.Schema({
  topicTitle: { type: String, required: true },
  explanation: { type: String, required: true },
  example: { type: String, default: '' },
  checkQuestion: { type: String, required: true },
  studentResponse: { type: String, default: null },
  evaluationFeedback: { type: String, default: null },
  isUnderstood: { type: Boolean, default: false },
  stepTimestamp: { type: Date, default: Date.now },
});

const teachingSessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    subjectName: {
      type: String,
      required: true,
    },
    unitNumber: {
      type: Number,
      required: true,
    },
    unitTitle: {
      type: String,
      default: 'Unit Curriculum',
    },
    topicsList: [
      {
        title: String,
        status: { type: String, enum: ['pending', 'current', 'completed', 'skipped'], default: 'pending' },
      },
    ],
    currentTopicIndex: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['in_progress', 'completed', 'paused'],
      default: 'in_progress',
    },
    steps: [teachingStepSchema],
  },
  { timestamps: true }
);

export const TeachingSession = mongoose.model('TeachingSession', teachingSessionSchema);
export default TeachingSession;
