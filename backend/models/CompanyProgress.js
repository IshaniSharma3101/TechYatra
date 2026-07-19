import mongoose from 'mongoose';

const companyProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    progress: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

const CompanyProgress = mongoose.model('CompanyProgress', companyProgressSchema);

export default CompanyProgress;
