export const baseTemplates = {
  'Software Engineer': [
    {
      id: 'se-1',
      title: "Programming Fundamentals",
      duration: "4 Weeks",
      difficulty: "Beginner",
      status: "Not Started",
      progress: 0,
      topics: ["Variables & Data Types", "Control Flow", "Functions", "OOP Basics"],
      resources: ["CS50 (Harvard)", "FreeCodeCamp JavaScript Algorithms"],
      actions: ["Write 10 simple scripts", "Build a calculator app"]
    },
    {
      id: 'se-2',
      title: "Data Structures & Algorithms",
      duration: "8 Weeks",
      difficulty: "Hard",
      status: "Not Started",
      progress: 0,
      topics: ["Arrays & Strings", "Linked Lists", "Trees & Graphs", "Dynamic Programming"],
      resources: ["NeetCode 150", "Striver SDE Sheet"],
      actions: ["Solve 100 LeetCode problems", "Participate in 2 contests"]
    },
    {
      id: 'se-3',
      title: "System Design Basics",
      duration: "4 Weeks",
      difficulty: "Intermediate",
      status: "Not Started",
      progress: 0,
      topics: ["Client-Server Model", "Databases & Caching", "Load Balancing"],
      resources: ["ByteByteGo", "Grokking the System Design Interview"],
      actions: ["Design a URL shortener", "Design a chat application"]
    }
  ],
  'Backend Developer': [
    {
      id: 'be-1',
      title: "Backend Languages & Frameworks",
      duration: "6 Weeks",
      difficulty: "Intermediate",
      status: "Not Started",
      progress: 0,
      topics: ["Java / Node.js / Python", "REST APIs", "Middleware", "Authentication"],
      resources: ["Spring Boot Documentation", "Node.js Complete Guide"],
      actions: ["Build a RESTful API", "Implement JWT auth"]
    },
    {
      id: 'be-2',
      title: "Databases & ORMs",
      duration: "4 Weeks",
      difficulty: "Intermediate",
      status: "Not Started",
      progress: 0,
      topics: ["SQL (PostgreSQL/MySQL)", "NoSQL (MongoDB)", "Entity Framework / Hibernate"],
      resources: ["SQLBolt", "MongoDB University"],
      actions: ["Design a normalized schema", "Write complex JOIN queries"]
    }
  ],
  'Frontend Developer': [
    {
      id: 'fe-1',
      title: "Web Fundamentals",
      duration: "4 Weeks",
      difficulty: "Beginner",
      status: "Not Started",
      progress: 0,
      topics: ["Semantic HTML", "Modern CSS", "JavaScript ES6+"],
      resources: ["MDN Web Docs", "JavaScript30"],
      actions: ["Build a landing page", "Build a JS calculator"]
    },
    {
      id: 'fe-2',
      title: "Modern UI Frameworks",
      duration: "6 Weeks",
      difficulty: "Intermediate",
      status: "Not Started",
      progress: 0,
      topics: ["React / Vue / Angular", "State Management", "Routing"],
      resources: ["React Official Docs", "Frontend Masters"],
      actions: ["Build a task manager app", "Implement Redux/Zustand"]
    }
  ]
};

export const fallbackTemplate = [
  {
    id: 'gen-1',
    title: "Core Fundamentals",
    duration: "4 Weeks",
    difficulty: "Beginner",
    status: "Not Started",
    progress: 0,
    topics: ["Programming Basics", "Problem Solving", "Version Control"],
    resources: ["Codecademy", "GitHub Learning Lab"],
    actions: ["Complete basic syntax courses", "Create a GitHub profile"]
  }
];
