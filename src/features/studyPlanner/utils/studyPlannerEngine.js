export const studyPlannerEngine = {
  generatePlan: (onboardingData = {}) => {
    const role = onboardingData.careerGoals?.[0] || 'Software Engineer';
    const weakness = onboardingData.weakness || 'DSA';
    const hours = onboardingData.studyHours || '2-4 Hours';

    let dailyTaskCount = 2;
    if (hours === '4-6 Hours') dailyTaskCount = 3;
    if (hours === '6+ Hours') dailyTaskCount = 4;

    const generateTasks = (day, topic1, topic2) => {
      const tasks = [
        { id: `${day}-1`, title: `Learn ${topic1} Concepts`, type: 'theory', completed: false, duration: '1 hr' },
        { id: `${day}-2`, title: `Practice 5 ${topic1} Questions`, type: 'practice', completed: false, duration: '1 hr' }
      ];
      
      if (dailyTaskCount >= 3) {
        tasks.push({ id: `${day}-3`, title: `Review ${topic2}`, type: 'revision', completed: false, duration: '1 hr' });
      }
      if (dailyTaskCount === 4) {
        tasks.push({ id: `${day}-4`, title: `Advanced ${topic1} Practice`, type: 'practice', completed: false, duration: '1.5 hrs' });
      }
      return tasks;
    };

    const getTopicsForRole = (r) => {
      if (r === 'Backend Developer') return ['Java', 'Spring Boot', 'SQL', 'System Design', 'API Design'];
      if (r === 'Frontend Developer') return ['JavaScript', 'React', 'CSS', 'DOM Manipulation', 'Web Vitals'];
      if (r === 'Cloud Engineer') return ['Linux', 'Networking', 'AWS', 'Docker', 'Kubernetes'];
      return ['Arrays', 'Strings', 'Hashing', 'Trees', 'Graphs']; // SE
    };

    const topics = getTopicsForRole(role);

    return {
      role: role,
      focusArea: weakness,
      progress: 0,
      generatedAt: new Date().toISOString(),
      schedule: [
        { id: 'mon', day: 'Monday', focus: topics[0], tasks: generateTasks('mon', topics[0], weakness) },
        { id: 'tue', day: 'Tuesday', focus: topics[1], tasks: generateTasks('tue', topics[1], topics[0]) },
        { id: 'wed', day: 'Wednesday', focus: weakness, tasks: generateTasks('wed', weakness, topics[1]) },
        { id: 'thu', day: 'Thursday', focus: topics[2], tasks: generateTasks('thu', topics[2], weakness) },
        { id: 'fri', day: 'Friday', focus: topics[3], tasks: generateTasks('fri', topics[3], topics[2]) },
        { id: 'sat', day: 'Saturday', focus: 'Mock Tests & Projects', tasks: [
            { id: 'sat-1', title: 'Give 1 Mock Interview', type: 'test', completed: false, duration: '1.5 hrs' },
            { id: 'sat-2', title: 'Work on Portfolio Project', type: 'project', completed: false, duration: '2 hrs' }
        ] },
        { id: 'sun', day: 'Sunday', focus: 'Revision & Planning', tasks: [
            { id: 'sun-1', title: 'Revise Week\'s Weaknesses', type: 'revision', completed: false, duration: '2 hrs' },
            { id: 'sun-2', title: 'Plan Next Week', type: 'planning', completed: false, duration: '30 mins' }
        ] },
      ]
    };
  }
};
