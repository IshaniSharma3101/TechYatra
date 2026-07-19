import ResumeAnalysis from '../models/ResumeAnalysis.js';

// @desc    Get logged in user's resume analysis
// @route   GET /api/resume-analyzer
// @access  Private
export const getResumeAnalysis = async (req, res) => {
  try {
    const record = await ResumeAnalysis.findOne({ userId: req.user.id });
    res.status(200).json({ success: true, analysis: record ? record.analysis : null });
  } catch (error) {
    console.error('Get Resume Analysis Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Save resume analysis result
// @route   POST /api/resume-analyzer
// @access  Private
export const saveResumeAnalysis = async (req, res) => {
  try {
    const { analysis } = req.body;

    const record = await ResumeAnalysis.findOneAndUpdate(
      { userId: req.user.id },
      { userId: req.user.id, analysis: analysis || null },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({ success: true, analysis: record.analysis });
  } catch (error) {
    console.error('Save Resume Analysis Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};
