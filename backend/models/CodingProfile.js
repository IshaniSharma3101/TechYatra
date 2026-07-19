import mongoose from 'mongoose';

const codingProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    profiles: {
      type: mongoose.Schema.Types.Mixed,
      default: { github: null, leetcode: null, codeforces: null },
    },
  },
  {
    timestamps: true,
  }
);

const CodingProfile = mongoose.model('CodingProfile', codingProfileSchema);

export default CodingProfile;
