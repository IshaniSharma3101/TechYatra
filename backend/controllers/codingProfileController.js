import CodingProfile from '../models/CodingProfile.js';
import { CodingProfileSyncWorker } from '../services/CodingProfileSyncWorker.js';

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

// @desc    Sync a single coding platform via public API worker (`Phase 5 Sync Engine`)
// @route   POST /api/coding-profiles/sync
// @access  Private
export const syncSingleProfile = async (req, res) => {
  try {
    const { platform, handleOrUrl } = req.body;
    if (!platform || !handleOrUrl) {
      return res.status(400).json({ success: false, message: 'Platform name and username/URL are required.' });
    }

    const syncedData = await CodingProfileSyncWorker.syncPlatform(platform, handleOrUrl);

    // Find existing profile or initialize empty object
    let record = await CodingProfile.findOne({ userId: req.user.id });
    const currentProfiles = record ? record.profiles || {} : { github: null, leetcode: null, codeforces: null };

    currentProfiles[platform.toLowerCase()] = syncedData;

    record = await CodingProfile.findOneAndUpdate(
      { userId: req.user.id },
      { userId: req.user.id, profiles: currentProfiles },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({ success: true, profiles: record.profiles, synced: syncedData });
  } catch (error) {
    console.error('Sync Coding Profile Error:', error.message);
    res.status(500).json({ success: false, message: 'Failed to sync platform profile.', error: error.message });
  }
};
