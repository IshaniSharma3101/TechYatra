import CodingProfile from '../models/CodingProfile.js';

// @desc    Get logged in user's connected coding profiles
// @route   GET /api/coding-profiles
// @access  Private
export const getCodingProfiles = async (req, res) => {
  try {
    const record = await CodingProfile.findOne({ userId: req.user.id });
    res.status(200).json({
      success: true,
      profiles: record ? record.profiles : { github: null, leetcode: null, codeforces: null },
    });
  } catch (error) {
    console.error('Get Coding Profiles Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Save or update connected coding profiles
// @route   POST /api/coding-profiles
// @access  Private
export const saveCodingProfiles = async (req, res) => {
  try {
    const { profiles } = req.body;

    const record = await CodingProfile.findOneAndUpdate(
      { userId: req.user.id },
      {
        userId: req.user.id,
        profiles: profiles || { github: null, leetcode: null, codeforces: null },
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({ success: true, profiles: record.profiles });
  } catch (error) {
    console.error('Save Coding Profiles Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};
