import CompanyProgress from '../models/CompanyProgress.js';

// @desc    Get logged in user's company preparation progress
// @route   GET /api/company-tracker
// @access  Private
export const getCompanyProgress = async (req, res) => {
  try {
    const record = await CompanyProgress.findOne({ userId: req.user.id });
    res.status(200).json({ success: true, progress: record ? record.progress : {} });
  } catch (error) {
    console.error('Get Company Progress Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Save entire company progress object
// @route   POST /api/company-tracker
// @access  Private
export const saveCompanyProgress = async (req, res) => {
  try {
    const { progress } = req.body;

    const record = await CompanyProgress.findOneAndUpdate(
      { userId: req.user.id },
      { userId: req.user.id, progress: progress || {} },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({ success: true, progress: record.progress });
  } catch (error) {
    console.error('Save Company Progress Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Update skill completion status for a company
// @route   PUT /api/company-tracker/skill
// @access  Private
export const updateSkillStatus = async (req, res) => {
  try {
    const { companyName, skillId, isCompleted } = req.body;

    let record = await CompanyProgress.findOne({ userId: req.user.id });
    if (!record) {
      record = new CompanyProgress({ userId: req.user.id, progress: {} });
    }

    const currentProgress = { ...record.progress };
    if (!currentProgress[companyName]) {
      currentProgress[companyName] = { completedSkills: [] };
    }

    let completedSkills = [...(currentProgress[companyName].completedSkills || [])];

    if (isCompleted) {
      if (!completedSkills.includes(skillId)) {
        completedSkills.push(skillId);
      }
    } else {
      completedSkills = completedSkills.filter((s) => s !== skillId);
    }

    currentProgress[companyName] = { ...currentProgress[companyName], completedSkills };
    record.progress = currentProgress;
    record.markModified('progress');
    await record.save();

    res.status(200).json({ success: true, progress: record.progress });
  } catch (error) {
    console.error('Update Skill Status Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};
