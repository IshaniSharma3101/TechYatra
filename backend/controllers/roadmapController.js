import Roadmap from '../models/Roadmap.js';

// @desc    Get logged in user's roadmap
// @route   GET /api/roadmap
// @access  Private
export const getRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findOne({ userId: req.user.id });
    res.status(200).json({ success: true, roadmap });
  } catch (error) {
    console.error('Get Roadmap Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Save or update user's entire roadmap
// @route   POST /api/roadmap
// @access  Private
export const saveRoadmap = async (req, res) => {
  try {
    const { totalDuration, generatedAt, roleTarget, companyTarget, phases } = req.body;

    const roadmap = await Roadmap.findOneAndUpdate(
      { userId: req.user.id },
      {
        userId: req.user.id,
        totalDuration,
        generatedAt: generatedAt || new Date(),
        roleTarget,
        companyTarget,
        phases: phases || [],
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({ success: true, roadmap });
  } catch (error) {
    console.error('Save Roadmap Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Update progress of a specific phase
// @route   PUT /api/roadmap/phase
// @access  Private
export const updatePhaseProgress = async (req, res) => {
  try {
    const { phaseId, status } = req.body;

    const roadmap = await Roadmap.findOne({ userId: req.user.id });
    if (!roadmap) {
      return res.status(404).json({ success: false, message: 'Roadmap not found' });
    }

    const phase = roadmap.phases.find((p) => p.id === phaseId);
    if (!phase) {
      return res.status(404).json({ success: false, message: 'Phase not found' });
    }

    phase.status = status;
    if (status === 'Completed') {
      phase.progress = 100;
    } else if (status === 'In Progress') {
      phase.progress = 50;
    } else {
      phase.progress = 0;
    }

    await roadmap.save();

    res.status(200).json({ success: true, roadmap });
  } catch (error) {
    console.error('Update Phase Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};
