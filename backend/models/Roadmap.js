import mongoose from 'mongoose';

const phaseSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    duration: { type: String },
    difficulty: { type: String },
    status: {
      type: String,
      enum: ['Not Started', 'In Progress', 'Completed'],
      default: 'Not Started',
    },
    progress: {
      type: Number,
      default: 0,
    },
    topics: [{ type: String }],
    resources: [{ type: String }],
    actions: [{ type: String }],
  },
  { _id: false }
);

const roadmapSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    totalDuration: { type: String },
    generatedAt: { type: Date, default: Date.now },
    roleTarget: { type: String },
    companyTarget: { type: String },
    phases: [phaseSchema],
  },
  {
    timestamps: true,
  }
);

// Ensure both id and _id are available when converted to JSON
roadmapSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id;
    return ret;
  },
});

const Roadmap = mongoose.model('Roadmap', roadmapSchema);

export default Roadmap;
