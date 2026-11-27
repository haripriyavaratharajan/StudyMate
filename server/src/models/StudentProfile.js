import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    institution: {
      type: String,
      default: 'College / University',
      trim: true,
    },
    department: {
      type: String,
      default: 'Computer Science & Engineering',
      trim: true,
    },
    degree: {
      type: String,
      default: 'B.Tech / B.E.',
      trim: true,
    },
    academicYear: {
      type: String,
      default: '3rd Year',
    },
    semester: {
      type: String,
      default: 'Semester 5',
    },
    learningPreferences: {
      difficulty: {
        type: String,
        enum: ['simple', 'standard', 'in-depth'],
        default: 'standard',
      },
      targetStudyHoursPerWeek: {
        type: Number,
        default: 15,
      },
      preferredStudyTimes: {
        type: String,
        default: 'Evening (6 PM - 10 PM)',
      },
    },
  },
  { timestamps: true }
);

export const StudentProfile = mongoose.model('StudentProfile', studentProfileSchema);
export default StudentProfile;
