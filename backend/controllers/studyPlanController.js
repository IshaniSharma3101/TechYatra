import StudyPlan from '../models/StudyPlan.js';

// @desc    Get logged in user's study plan
// @route   GET /api/study-planner
// @access  Private
export const getStudyPlan = async (req, res) => {
  try {
    const plan = await StudyPlan.findOne({ userId: req.user.id });
    res.status(200).json({ success: true, plan });
  } catch (error) {
    console.error('Get Study Plan Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Save or update user's study plan
// @route   POST /api/study-planner
// @access  Private
export const saveStudyPlan = async (req, res) => {
  try {
    const { role, focusArea, progress, generatedAt, schedule } = req.body;

    const plan = await StudyPlan.findOneAndUpdate(
      { userId: req.user.id },
      {
        userId: req.user.id,
        role,
        focusArea,
        progress: progress || 0,
        generatedAt: generatedAt || new Date(),
        schedule: schedule || [],
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({ success: true, plan });
  } catch (error) {
    console.error('Save Study Plan Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Toggle study task completion status
// @route   PUT /api/study-planner/task
// @access  Private
export const toggleTaskCompletion = async (req, res) => {
  try {
    const { dayId, taskId } = req.body;

    const plan = await StudyPlan.findOne({ userId: req.user.id });
    if (!plan) {
      return res.status(404).json({ success: false, message: 'Study plan not found' });
    }

    const day = plan.schedule.find((d) => d.id === dayId);
    if (day) {
      const task = day.tasks.find((t) => t.id === taskId);
      if (task) {
        task.completed = !task.completed;
      }
    }

    // Recalculate progress
    let completedCount = 0;
    let totalCount = 0;
    plan.schedule.forEach((d) => {
      d.tasks.forEach((t) => {
        totalCount++;
        if (t.completed) completedCount++;
      });
    });

    plan.progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

    await plan.save();

    res.status(200).json({ success: true, plan });
  } catch (error) {
    console.error('Toggle Task Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};
