require('dotenv').config();
const mongoose = require('mongoose');
const Profile = require('./models/Profile');

const portfolioData = {
  name: 'Rohini Vinod Gurav',
  firstName: 'Rohini Vinod',
  lastName: 'Gurav',
  photoUrl: '/profile.jpg',
  roles: ['MCA Student', 'MERN Stack Developer', 'Full-Stack Developer', 'Software Developer'],
  heroDesc:
    'Final-year MCA student at University of Mumbai building clean, scalable MERN stack and AI web applications. Open to Software Developer roles and internships.',
  aboutSub: 'Full-Stack Software Developer',
  aboutBio1:
    'Pursuing MCA at Aditya Institute of Management Studies & Research (AIMSR), Borivali West (University of Mumbai), with strong skills in DSA, databases, and MERN stack development.',
  aboutBio2:
    'Experienced in data operations and web development through internships at PRODOCS and InTernPe, and 3rd rank holder in the Smart India Hackathon (SIH) internal round.',
  dob: '09 Jan 2004',
  location: 'Malad (E), Mumbai',
  fullAddress: 'Malad (East), Mumbai – 400097',
  languages: 'English, Hindi, Marathi',
  phone: '9326505731',
  email: 'rohinigurav0901@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rohinigurav1917',
  github: 'https://github.com/rohinigurav1917',
  experience: [
    {
      duration: '8 Mos · Dec 2024 – Aug 2025',
      title: 'Operations & Data Trainee',
      company: 'PRODOCS Solutions Limited',
      points: [
        'Mastered operational workflows, data validation, and quality standards.',
        'Collaborated with teams on live database operations and reporting.'
      ]
    },
    {
      duration: '1 Month',
      title: 'Web Developer Intern',
      company: 'InTernPe',
      points: [
        'Built responsive web UI tasks, research logs, and structured content.',
        'Delivered daily project milestones via virtual stand-ups.'
      ]
    }
  ],
  education: [
    {
      periodAndScore: '2025–2027 (Pursuing) · CGPA - 8.64',
      degree: 'MCA – Master of Computer Applications',
      institution: 'AIMSR, Borivali (West) · University of Mumbai'
    },
    {
      periodAndScore: '2024 · CGPA - 7.07',
      degree: 'BCA – Bachelor of Computer Applications',
      institution: "M.D. Shah Mahila College, Malad (East) · SNDT Women's University"
    },
    {
      periodAndScore: '2021 · 76.83%',
      degree: 'HSC – 12th (Commerce with Maths)',
      institution: 'P.D. Turakhia Junior College of Commerce & Science, Malad (East) · MSBSHSE'
    }
  ],
  certifications: [
    {
      title: 'Ethical Hacking',
      issuer: 'Swayam (National Programme on Technology Enhanced Learning) NPTEL',
      icon: 'bi-shield-fill-check',
      isAchievement: false
    },
    {
      title: 'Cyber Security',
      issuer: 'Swayam (National Programme on Technology Enhanced Learning) NPTEL',
      icon: 'bi-lock-fill',
      isAchievement: false
    },
    {
      title: 'JS & Web Designing',
      issuer: 'Dr. M.L. Patel Institute of Vocational Studies',
      icon: 'bi-award-fill',
      isAchievement: false
    },
    {
      title: 'Advance Office Automation',
      issuer: 'Dr. M.L. Patel Institute of Vocational Studies',
      icon: 'bi-award-fill',
      isAchievement: false
    },
    {
      title: 'Course in Advance Java + Project',
      issuer: 'Dr. M.L. Patel Institute of Vocational Studies',
      icon: 'bi-filetype-java',
      isAchievement: false
    },
    {
      title: 'Database Programming with SQL',
      issuer: 'Oracle Academy · Achievement',
      icon: 'bi-trophy-fill',
      isAchievement: true
    },
    {
      title: 'SIH (Smart India Hackathon)',
      issuer: '🥉 3rd Rank (Achievement)',
      icon: 'bi-trophy-fill',
      isAchievement: true
    }
  ],
  skills: {
    languages: [
      { name: 'Java', level: 82 },
      { name: 'Python', level: 80 },
      { name: 'C++ / C#', level: 72 }
    ],
    web: [
      { name: 'HTML5 & CSS3', level: 90 },
      { name: 'JavaScript (ES6+)', level: 82 },
      { name: 'React.js & Angular', level: 76 },
      { name: 'Node.js & Express.js', level: 74 }
    ],
    databasesAndTools: [
      { name: 'MySQL', level: 78 },
      { name: 'MongoDB', level: 75 },
      { name: 'Git & GitHub', level: 82 }
    ],
    coreConcepts: [
      'DSA',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Generative AI',
      'Ethical Hacking',
      'Cyber Security'
    ]
  },
  projects: [
    {
      title: 'EliteFit AI Gym',
      description:
        'AI fitness platform with biometric profiling, progress tracking, AI coaching, and custom workouts powered by Google Gemini API.',
      icon: 'bi-activity',
      tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Gemini AI'],
      githubUrl: 'https://github.com/rohinigurav1917',
      liveUrl: 'https://elitefit-ai-gym.vercel.app',
      featured: true
    },
    {
      title: 'CineWave Ticket Booking',
      description:
        'Full-stack MERN movie booking app with seat & snack selection, watchlist, admin dashboard, and date-gated QR ticket passes.',
      icon: 'bi-film',
      tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind'],
      githubUrl: 'https://github.com/rohinigurav1917',
      liveUrl: 'https://cine-wave-woad.vercel.app',
      featured: true
    },
    {
      title: 'AI & ML Hub',
      description:
        'Interactive learning portal showcasing 30+ AI & ML courses and projects with copyable source code and video tutorials.',
      icon: 'bi-robot',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'ML'],
      githubUrl: 'https://github.com/rohinigurav1917',
      liveUrl: 'https://ai-ml-hub.vercel.app',
      featured: false
    },
    {
      title: 'Bliss Flower Shop',
      description:
        'Online floral boutique and bouquet booking web app with user auth, profile management, shopping cart, and checkout flow.',
      icon: 'bi-flower1',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'MySQL'],
      githubUrl: 'https://github.com/rohinigurav1917/Bliss-Flower-Shop',
      liveUrl: 'https://bliss-flower-shop.onrender.com',
      featured: false
    }
  ]
};

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Profile.deleteMany({});
    await Profile.create(portfolioData);
    console.log('Portfolio seeded successfully!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Seeding error:', err);
    process.exit(1);
  });