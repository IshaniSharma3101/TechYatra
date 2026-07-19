import Goal from '../models/Goal.js';

// @desc    Get logged in user's goals
// @route   GET /api/goals
// @access  Private
export const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ userId: req.user.id }).sort({ createdAt: 1 });
    res.status(200).json({ success: true, goals });
  } catch (error) {
    console.error('Get Goals Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Create a new goal
// @route   POST /api/goals
// @access  Private
export const createGoal = async (req, res) => {
  try {
    const { text, type, status } = req.body;

    if (!text) {
      return res.status(400).json({ success: false, message: 'Please add a goal text' });
    }

    const goal = await Goal.create({
      userId: req.user.id,
      text,
      type: type || 'Custom',
      status: status || 'Not Started',
    });

    res.status(201).json({ success: true, goal });
  } catch (error) {
    console.error('Create Goal Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Update a goal
// @route   PUT /api/goals/:id
// @access  Private
export const updateGoal = async (req, res) => {
  try {
    let goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    // Make sure the logged in user matches the goal owner
    if (goal.userId.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Not authorized to update this goal' });
    }

    goal = await Goal.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, goal });
  } catch (error) {
    console.error('Update Goal Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Delete a goal
// @route   DELETE /api/goals/:id
// @access  Private
export const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    // Make sure the logged in user matches the goal owner
    if (goal.userId.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Not authorized to delete this goal' });
    }

    await goal.deleteOne();

    res.status(200).json({ success: true, id: req.params.id });
  } catch (error) {
    console.error('Delete Goal Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};
