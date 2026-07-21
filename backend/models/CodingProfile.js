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

// Ensure both id and _id are available when converted to JSON
codingProfileSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id;
    return ret;
  },
});

const CodingProfile = mongoose.model('CodingProfile', codingProfileSchema);

export default CodingProfile;
