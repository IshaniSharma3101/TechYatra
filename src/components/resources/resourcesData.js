export const stats = [
  { label: 'Curated Resources', value: '500+' },
  { label: 'Learning Paths', value: '50+' },
  { label: 'Students Guided', value: '10,000+' },
];

export const topResources = [
  {
    id: 'striver-a2z',
    name: 'Striver A2Z DSA Sheet',
    author: 'Striver',
    platform: 'YouTube / GitHub',
    duration: '12 Weeks',
    difficulty: 'Beginner',
    rating: 9.5,
    bestFor: 'Placement Preparation',
  },
  {
    id: 'dbms-rev',
    name: 'DBMS Revision Notes',
    author: 'CoreCS',
    platform: 'Notion',
    duration: '1 Week',
    difficulty: 'Intermediate',
    rating: 9.0,
    bestFor: 'Quick Revision',
  },
  {
    id: 'os-deep',
    name: 'Operating Systems Deep-Dive',
    author: 'EduCore',
    platform: 'Coursera',
    duration: '6 Weeks',
    difficulty: 'Intermediate',
    rating: 8.8,
    bestFor: 'Core Strengthening',
  },
  {
    id: 'web-fullstack',
    name: 'Modern Fullstack Web',
    author: 'CodeCampus',
    platform: 'Udemy',
    duration: '10 Weeks',
    difficulty: 'Beginner',
    rating: 9.1,
    bestFor: 'Project Portfolio',
  },
];

export const categories = [
  { id: 'dsa', name: 'DSA', desc: 'Data structures & algorithms', icon: 'Zap', gradient: 'from-purple-500 to-pink-500' },
  { id: 'dbms', name: 'DBMS', desc: 'Databases and SQL', icon: 'Database', gradient: 'from-emerald-500 to-teal-400' },
  { id: 'os', name: 'OS', desc: 'Operating systems & concurrency', icon: 'Cpu', gradient: 'from-orange-400 to-rose-400' },
  { id: 'cn', name: 'CN', desc: 'Computer networks', icon: 'Share2', gradient: 'from-sky-500 to-indigo-500' },
  { id: 'oop', name: 'OOP', desc: 'Object oriented programming', icon: 'Box', gradient: 'from-violet-500 to-fuchsia-500' },
  { id: 'web', name: 'Web Dev', desc: 'Frontend & Backend', icon: 'Globe', gradient: 'from-cyan-400 to-blue-500' },
  { id: 'sd', name: 'System Design', desc: 'Scalable system patterns', icon: 'Layers', gradient: 'from-slate-500 to-cyan-500' },
  { id: 'ai', name: 'AI / ML', desc: 'Models & ML engineering', icon: 'Cpu', gradient: 'from-pink-400 to-orange-400' },
  { id: 'cloud', name: 'Cloud', desc: 'Cloud & infra', icon: 'Server', gradient: 'from-emerald-400 to-lime-400' },
  { id: 'devops', name: 'DevOps', desc: 'CI/CD & reliability', icon: 'Repeat', gradient: 'from-rose-400 to-pink-500' },
];

export const paths = [
  { id: 'beginner', title: 'Beginner Path', duration: '8 Weeks', resources: 30, difficulty: 'Beginner', completion: 12 },
  { id: 'intermediate', title: 'Intermediate Path', duration: '12 Weeks', resources: 45, difficulty: 'Intermediate', completion: 40 },
  { id: 'advanced', title: 'Advanced Path', duration: '20 Weeks', resources: 70, difficulty: 'Advanced', completion: 6 },
  { id: 'interview', title: 'Interview Prep Path', duration: '10 Weeks', resources: 50, difficulty: 'Mixed', completion: 22 },
];

export const recommendations = [
  { id: 'striver-trees', name: 'Striver Trees Playlist', author: 'Striver', duration: '2 Weeks', difficulty: 'Intermediate', rating: 9.6 },
  { id: 'leetcode-trees', name: 'LeetCode Tree Problems', author: 'LeetMaster', duration: '1 Week', difficulty: 'Intermediate', rating: 9.3 },
  { id: 'graph-practice', name: 'Graph Practice Set', author: 'AlgoDaily', duration: '3 Weeks', difficulty: 'Advanced', rating: 9.4 },
];

export const collections = [
  { id: 'amazon-sde', title: 'Amazon SDE Preparation Collection', items: 45, duration: '12 W', difficulty: 'Advanced', popularity: 9.4 },
  { id: 'google-int', title: 'Google Interview Collection', items: 38, duration: '10 W', difficulty: 'Advanced', popularity: 9.2 },
  { id: 'core-cs', title: 'Core CS Master Collection', items: 60, duration: '20 W', difficulty: 'Mixed', popularity: 9.1 },
  { id: 'striver-pack', title: 'Striver Placement Collection', items: 25, duration: '8 W', difficulty: 'Beginner', popularity: 8.9 },
];

export const roadmaps = [
  { id: 'dsa-roadmap', title: 'DSA Roadmap', difficulty: 'Mixed', duration: '12 W', topics: ['Arrays', 'Trees', 'Graphs', 'DP'] },
  { id: 'amazon-roadmap', title: 'Amazon Preparation Roadmap', difficulty: 'Advanced', duration: '14 W', topics: ['DSA', 'SD', 'Behavioral'] },
  { id: 'fullstack-roadmap', title: 'Full Stack Roadmap', difficulty: 'Mixed', duration: '16 W', topics: ['Frontend', 'Backend', 'DB'] },
  { id: 'cloud-roadmap', title: 'Cloud Engineer Roadmap', difficulty: 'Intermediate', duration: '10 W', topics: ['Networking', 'Infra', 'Security'] },
];

export const trending = [
  { id: 'most-viewed', label: 'Most Viewed This Week', items: ['striver-a2z', 'web-fullstack', 'striver-trees'] },
  { id: 'most-bookmarked', label: 'Most Bookmarked', items: ['striver-a2z', 'amazon-sde'] },
  { id: 'highest-rated', label: 'Highest Rated', items: ['striver-trees', 'graph-practice'] },
  { id: 'fast-growing', label: 'Fastest Growing', items: ['ai-bootcamp', 'cloud-basics'] },
];
