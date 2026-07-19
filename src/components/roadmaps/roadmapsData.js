export const destinations = [
  { id: 'placement-ready', emoji: '🚀', title: 'Placement Ready', desc: 'Master all core CS fundamentals', difficulty: 'Hard', duration: '6 Months', progress: 42 },
  { id: 'amazon-sde', emoji: '💼', title: 'Amazon SDE', desc: 'Ace Amazon technical interviews', difficulty: 'Hard', duration: '6 Months', progress: 42 },
  { id: 'fullstack', emoji: '🌐', title: 'Full Stack Developer', desc: 'Build end-to-end web applications', difficulty: 'Intermediate', duration: '8 Months', progress: 18 },
  { id: 'cloud-eng', emoji: '☁️', title: 'Cloud Engineer', desc: 'Master cloud infrastructure', difficulty: 'Intermediate', duration: '6 Months', progress: 5 },
  { id: 'devops', emoji: '⚙️', title: 'DevOps Engineer', desc: 'CI/CD, deployment & reliability', difficulty: 'Advanced', duration: '5 Months', progress: 0 },
  { id: 'ai-ml', emoji: '🤖', title: 'AI/ML Engineer', desc: 'Models, training & deployment', difficulty: 'Advanced', duration: '10 Months', progress: 8 },
  { id: 'frontend', emoji: '📱', title: 'Frontend Developer', desc: 'React, Vue, Angular mastery', difficulty: 'Intermediate', duration: '4 Months', progress: 0 },
  { id: 'backend', emoji: '🖥️', title: 'Backend Developer', desc: 'Server-side & database design', difficulty: 'Intermediate', duration: '5 Months', progress: 12 },
];

export const activeJourneys = [
  { id: 'amazon-sde', title: 'Amazon SDE', progress: 42, nextTopic: 'Graphs', topicsCompleted: 8, topicsTotal: 19 },
  { id: 'fullstack', title: 'Full Stack Developer', progress: 18, nextTopic: 'JavaScript', topicsCompleted: 3, topicsTotal: 16 },
];

export const roadmapTopics = {
  'amazon-sde': [
    { id: 1, name: 'Arrays & Strings', status: 'completed', importance: 5, difficulty: 3, time: '2 Weeks' },
    { id: 2, name: 'Linked Lists', status: 'completed', importance: 4, difficulty: 2, time: '1 Week' },
    { id: 3, name: 'Stacks & Queues', status: 'completed', importance: 4, difficulty: 2, time: '1 Week' },
    { id: 4, name: 'Binary Trees', status: 'completed', importance: 5, difficulty: 4, time: '2 Weeks' },
    { id: 5, name: 'BST & AVL Trees', status: 'completed', importance: 4, difficulty: 4, time: '1.5 Weeks' },
    { id: 6, name: 'Graphs', status: 'in-progress', importance: 5, difficulty: 4, time: '2 Weeks' },
    { id: 7, name: 'Dynamic Programming', status: 'locked', importance: 5, difficulty: 5, time: '3 Weeks' },
    { id: 8, name: 'Greedy Algorithms', status: 'locked', importance: 3, difficulty: 3, time: '1 Week' },
    { id: 9, name: 'Bit Manipulation', status: 'locked', importance: 2, difficulty: 2, time: '1 Week' },
    { id: 10, name: 'System Design', status: 'locked', importance: 5, difficulty: 5, time: '4 Weeks' },
    { id: 11, name: 'Database Design', status: 'locked', importance: 4, difficulty: 4, time: '2 Weeks' },
    { id: 12, name: 'Operating Systems', status: 'locked', importance: 4, difficulty: 4, time: '2 Weeks' },
    { id: 13, name: 'Computer Networks', status: 'locked', importance: 3, difficulty: 3, time: '1.5 Weeks' },
    { id: 14, name: 'DBMS Deep Dive', status: 'locked', importance: 4, difficulty: 4, time: '2 Weeks' },
    { id: 15, name: 'Behavioral Questions', status: 'locked', importance: 5, difficulty: 2, time: '1 Week' },
    { id: 16, name: 'Mock Interviews 1-3', status: 'locked', importance: 5, difficulty: 3, time: '2 Weeks' },
    { id: 17, name: 'Mock Interviews 4-6', status: 'locked', importance: 5, difficulty: 3, time: '2 Weeks' },
    { id: 18, name: 'Final Revisions', status: 'locked', importance: 4, difficulty: 1, time: '1 Week' },
    { id: 19, name: 'Placement Ready!', status: 'locked', importance: 5, difficulty: 0, time: '0 Days' },
  ],
};

export const achievements = [
  { id: 'arrays-master', emoji: '🏆', title: 'Arrays Master', desc: 'Complete 50 array problems', unlocked: true },
  { id: 'tree-explorer', emoji: '🌳', title: 'Tree Explorer', desc: 'Master all tree types', unlocked: true },
  { id: 'graph-warrior', emoji: '⚔️', title: 'Graph Warrior', desc: 'Solve 30 graph problems', unlocked: false },
  { id: 'dp-champion', emoji: '🎯', title: 'DP Champion', desc: 'Conquer dynamic programming', unlocked: false },
  { id: 'system-architect', emoji: '🏗️', title: 'System Architect', desc: 'Design 5 systems', unlocked: false },
  { id: 'placement-ready', emoji: '🚀', title: 'Placement Ready', desc: 'Complete the full roadmap', unlocked: false },
];

export const analytics = {
  topicsCompleted: 8,
  topicsRemaining: 11,
  completionPercentage: 42,
  currentStreak: 14,
  xpEarned: 420,
  weeksActive: 8,
};

export const collections = [
  {
    category: 'Placement Roadmaps',
    items: ['Placement Ready', 'FAANG Preparation', 'Startup SDE', 'Service-Based Placement'],
  },
  {
    category: 'Company Roadmaps',
    items: ['Amazon SDE', 'Google SDE', 'Microsoft SDE', 'Meta SDE', 'Apple SDE', 'Tesla Intern'],
  },
  {
    category: 'Role-Based Roadmaps',
    items: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'DevOps Engineer', 'Cloud Engineer', 'AI/ML Engineer'],
  },
  {
    category: 'Semester-Based Roadmaps',
    items: ['3rd Year Student', '4th Year Student', '2nd Year Student', 'Rapid Placement (3 Months)'],
  },
];

export const featuredResources = [
  { type: 'Video', title: 'Striver Graphs Playlist', platform: 'YouTube', duration: '8 Hours' },
  { type: 'Notes', title: 'Graph Theory Notes', platform: 'Notion', duration: 'Quick Reference' },
  { type: 'Problems', title: '30 Graph Practice Problems', platform: 'LeetCode', duration: '10 Hours' },
  { type: 'Interview', title: 'Graph Patterns in Interviews', platform: 'Course', duration: '2 Hours' },
];

export const topicDetails = {
  graphs: {
    name: 'Graphs',
    importance: 5,
    difficulty: 4,
    time: '2 Weeks',
    prerequisites: ['Linked Lists', 'Queues', 'Stacks'],
    status: 'in-progress',
    resources: featuredResources,
    practiceCount: 30,
  },
};
