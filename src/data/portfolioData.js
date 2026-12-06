/**
 * Centralized portfolio data for Shanker.
 * Update this file to modify personal details, skills, projects,
 * education, achievements, certifications, and links without editing components.
 */

export const portfolioData = {
  personal: {
    name: 'Shanker',
    initials: 'S',
    title: 'B.Tech Information Technology Student',
    location: 'Coimbatore, Tamil Nadu',
    email: 'shanker2502@gmail.com',
    phone: '+91 9566569210',
    // Optional: place a photo inside public/assets/ (e.g. '/assets/profile.jpg').
    // Leave empty to display the monogram/initials badge instead.
    profileImage: '',
    summary:
      'B.Tech Information Technology student with a strong foundation in Java and Data Structures & Algorithms. Interested in software development, problem-solving, and exploring new technologies. Eager to apply technical knowledge and develop practical skills.',
    languages: [
      { name: 'Tamil', level: 'Native' },
      { name: 'English', level: 'Fluent' },
    ],
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ],

  skillCategories: [
    {
      category: 'Programming Languages',
      items: ['Java', 'C'],
    },
    {
      category: 'Frameworks & Libraries',
      items: ['Streamlit'],
    },
    {
      category: 'Tools & Technologies',
      items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA'],
    },
    {
      category: 'Other Technical Skills',
      items: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'Problem Solving',
      ],
    },
  ],

  projects: [
    {
      id: 'adaptive-quiz-generator',
      name: 'Adaptive Quiz Generator',
      description:
        'Built an interactive quiz application that creates questions based on user input, featuring a clean interface and modular code structure.',
      highlights: [
        'Built an interactive quiz application that creates questions based on user input.',
        'Designed a simple and easy-to-use interface with Streamlit.',
        'Structured the project into separate modules to keep the code organized.',
      ],
      technologies: ['Streamlit'],
      // Add your actual repository or live deployment URLs below when available.
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'student-performance-prediction',
      name: 'Student Performance Prediction',
      description:
        'Built a machine learning model to predict student academic performance by analyzing student data and evaluating the model in Python.',
      highlights: [
        'Built a machine learning model to predict student academic performance.',
        'Analyzed student data to understand the factors affecting performance.',
        'Used Python to train and evaluate the prediction model.',
      ],
      technologies: ['Python', 'Machine Learning'],
      // Add your actual repository or live deployment URLs below when available.
      githubUrl: '',
      liveUrl: '',
    },
  ],

  education: [
    {
      id: 'btech-it',
      degree: 'B.Tech — Information Technology',
      institution: 'VSB College of Engineering & Technical Campus',
      period: '2025–2029',
      academicDetails: 'CGPA: 8.13',
      location: 'Coimbatore, Tamil Nadu',
    },
  ],

  achievements: [
    {
      id: 'genai-hackathon',
      title: '3rd Prize — GenAI & Agentic AI Hackathon',
      issuer: 'VSB College',
      details: 'Team Nova Mind • 6-hour Hackathon',
      type: 'Hackathon Award',
    },
  ],

  certifications: [
    {
      id: 'nptel-java',
      title: 'Programming in Java',
      issuer: 'NPTEL, IIT Kharagpur',
      credential: 'Elite Certification',
      score: 'Score: 95%',
      date: 'Jan–Apr 2026',
    },
    {
      id: 'nptel-dsa-java',
      title: 'Data Structure and Algorithms Using Java',
      issuer: 'NPTEL, IIT Kharagpur',
      credential: 'Elite Certification',
      score: 'Score: 69%',
      date: 'Jul–Oct 2026',
    },
    {
      id: 'aws-cloud-practitioner',
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'AWS Training & Certification',
      credential: 'Completion Certificate',
      score: '',
      date: 'September 2026',
    },
  ],

  socialLinks: [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      // Replace empty string with your actual LinkedIn profile URL
      url: '',
      placeholderLabel: 'LinkedIn profile URL pending',
    },
    {
      id: 'github',
      name: 'GitHub',
      // Replace empty string with your actual GitHub profile URL
      url: '',
      placeholderLabel: 'GitHub profile URL pending',
    },
    {
      id: 'leetcode',
      name: 'LeetCode',
      // Replace empty string with your actual LeetCode profile URL
      url: '',
      placeholderLabel: 'LeetCode profile URL pending',
    },
  ],
}
