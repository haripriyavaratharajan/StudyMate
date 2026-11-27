import mongoose from 'mongoose';

const flashcardSchema = new mongoose.Schema(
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
    topic: {
      type: String,
      required: true,
    },
    front: {
      type: String,
      required: true,
    },
    back: {
      type: String,
      required: true,
    },
    confidence: {
      type: String,
      enum: ['know_it', 'need_revision', 'difficult', 'unrated'],
      default: 'unrated',
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    intervalDays: {
      type: Number,
      default: 1,
    },
    nextReviewDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export const Flashcard = mongoose.model('Flashcard', flashcardSchema);
export default Flashcard;
