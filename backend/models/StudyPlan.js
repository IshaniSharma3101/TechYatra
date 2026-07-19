import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    type: { type: String },
    completed: { type: Boolean, default: false },
    duration: { type: String },
  },
  { _id: false }
);

const daySchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    day: { type: String, required: true },
    focus: { type: String },
    tasks: [taskSchema],
  },
  { _id: false }
);

const studyPlanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    role: { type: String },
    focusArea: { type: String },
    progress: { type: Number, default: 0 },
    generatedAt: { type: Date, default: Date.now },
    schedule: [daySchema],
  },
  {
    timestamps: true,
  }
);

const StudyPlan = mongoose.model('StudyPlan', studyPlanSchema);

export default StudyPlan;
