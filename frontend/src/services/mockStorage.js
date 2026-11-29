// Client-side fallback storage for Cloud/Netlify deployments when local backend is unreachable
const INITIAL_USERS = [
  {
    id: 'user_student_1',
    _id: 'user_student_1',
    name: 'Rahul Sharma',
    email: 'rahul.student@test.com',
    password: 'Test@1234',
    role: 'student',
  },
  {
    id: 'user_recruiter_1',
    _id: 'user_recruiter_1',
    name: 'Priya Recruiter',
    email: 'priya.recruiter@google.com',
    password: 'Test@1234',
    role: 'recruiter',
  },
  {
    id: 'user_admin_1',
    _id: 'user_admin_1',
    name: 'Campus Administrator',
    email: 'admin@campus.edu',
    password: 'Admin@1234',
    role: 'admin',
  },
];

const INITIAL_JOBS = [
  {
    _id: 'job_1',
    id: 'job_1',
    title: 'Associate Software Development Engineer (SDE-1)',
    company: {
      name: 'Google India',
      logoUrl: 'https://logo.clearbit.com/google.com',
      website: 'https://careers.google.com',
      industry: 'Technology & Cloud',
      location: 'Bangalore, Karnataka',
    },
    applyUrl: 'https://www.google.com/about/careers/applications/jobs/results/?q=software%20engineer',
    jobType: 'full_time',
    workMode: 'hybrid',
    location: 'Bangalore, Karnataka',
    salaryMin: 1800000,
    salaryMax: 2800000,
    minCgpa: 7.5,
    eligibleBranches: ['Computer Science', 'CSE', 'Information Technology', 'ECE'],
    graduationYear: 2025,
    backlogs: 0,
    openings: 12,
    requiredSkills: ['JavaScript', 'React', 'Node.js', 'Data Structures', 'Algorithms', 'Distributed Systems'],
    responsibilities: [
      'Design, build, test, deploy, and maintain robust frontend and backend services at global scale.',
      'Collaborate across cross-functional product, UX, and infrastructure engineering teams.',
      'Optimize critical services for latency, fault tolerance, and high availability.',
    ],
    qualifications: [
      'B.Tech / M.Tech in CSE, IT, or related technical disciplines with graduation in 2025.',
      'Solid command over data structures, algorithmic complexity, and Object-Oriented design.',
    ],
    selectionProcess: ['Online Technical Assessment', 'Technical Coding Round 1', 'Technical Coding Round 2', 'Googleyness & Leadership'],
    description: 'Join our Core Engineering Team building scalable, distributed cloud infrastructure and consumer products used by millions worldwide.',
    deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    _id: 'job_2',
    id: 'job_2',
    title: 'Software Engineer - Azure Cloud & Developer Tools',
    company: {
      name: 'Microsoft India',
      logoUrl: 'https://logo.clearbit.com/microsoft.com',
      website: 'https://careers.microsoft.com',
      industry: 'Technology & Enterprise Software',
      location: 'Hyderabad, Telangana',
    },
    applyUrl: 'https://jobs.careers.microsoft.com/global/en/search?q=Software%20Engineer',
    jobType: 'full_time',
    workMode: 'hybrid',
    location: 'Hyderabad, Telangana',
    salaryMin: 1600000,
    salaryMax: 2600000,
    minCgpa: 7.0,
    eligibleBranches: ['Computer Science', 'CSE', 'Information Technology', 'ECE'],
    graduationYear: 2025,
    backlogs: 0,
    openings: 15,
    requiredSkills: ['C#', '.NET Core', 'TypeScript', 'React', 'Azure', 'Microservices'],
    responsibilities: [
      'Architect resilient microservices for Azure Cloud computing and developer platforms.',
      'Develop modern cloud-first web experiences using React and TypeScript.',
    ],
    qualifications: [
      'B.Tech CSE/IT with CGPA 7.0+ and zero active backlogs.',
      'Strong grasp of OOP principles, concurrency, and cloud native architectures.',
    ],
    selectionProcess: ['Online Cognitive & Coding Test', 'Technical Round 1 (DSA)', 'Technical Round 2 (System Design)', 'AA Interview'],
    description: 'Empower every person and organization on the planet to achieve more. Work on the core Azure platform and scalable cloud services.',
    deadline: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    _id: 'job_3',
    id: 'job_3',
    title: 'Software Development Engineer I (SDE-1)',
    company: {
      name: 'Amazon India',
      logoUrl: 'https://logo.clearbit.com/amazon.com',
      website: 'https://amazon.jobs',
      industry: 'Cloud & E-Commerce',
      location: 'Bangalore, Karnataka',
    },
    applyUrl: 'https://www.amazon.jobs/en/search?base_query=Software+Development+Engineer',
    jobType: 'full_time',
    workMode: 'on_site',
    location: 'Bangalore, Karnataka',
    salaryMin: 1700000,
    salaryMax: 2500000,
    minCgpa: 7.0,
    eligibleBranches: ['Computer Science', 'CSE', 'Information Technology'],
    graduationYear: 2025,
    backlogs: 0,
    openings: 20,
    requiredSkills: ['Java', 'AWS', 'Distributed Systems', 'Algorithms', 'SQL', 'DynamoDB'],
    responsibilities: [
      'Write clean, maintainable, and robust Java code following Amazon Leadership Principles.',
      'Operate mission-critical services that power e-commerce ordering and checkout pipelines.',
    ],
    qualifications: [
      'B.Tech CSE/IT Batch 2025 with strong problem solving skills.',
      'Proficiency in Java, C++, or modern systems languages.',
    ],
    selectionProcess: ['Amazon Online Assessment', 'Technical Interview 1', 'Technical Interview 2', 'Bar Raiser Round'],
    description: 'Work backwards from the customer. Amazon SDEs own design, implementation, and deployment of services operating at unmatched global volume.',
    deadline: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    _id: 'job_4',
    id: 'job_4',
    title: 'Software Engineer - University Graduate',
    company: {
      name: 'Meta',
      logoUrl: 'https://logo.clearbit.com/meta.com',
      website: 'https://metacareers.com',
      industry: 'Social Technologies & AI',
      location: 'Gurgaon, Haryana',
    },
    applyUrl: 'https://metacareers.com/jobs?q=software%20engineer',
    jobType: 'full_time',
    workMode: 'hybrid',
    location: 'Gurgaon, Haryana',
    salaryMin: 2000000,
    salaryMax: 3200000,
    minCgpa: 8.0,
    eligibleBranches: ['Computer Science', 'CSE', 'Information Technology'],
    graduationYear: 2025,
    backlogs: 0,
    openings: 6,
    requiredSkills: ['Python', 'React', 'C++', 'GraphQL', 'Machine Learning', 'System Design'],
    responsibilities: [
      'Build consumer interfaces and high-scale backend engines for billions of active users.',
      'Optimize AI recommendation feeds and real-time streaming architectures.',
    ],
    qualifications: [
      'Bachelor’s or Master’s in Computer Science or related degree with 8.0+ CGPA.',
      'Proven expertise in data structures, algorithms, and modular design.',
    ],
    selectionProcess: ['Screening Coding Challenge', 'Technical Coding Interview 1', 'Technical Coding Interview 2', 'Behavioral Round'],
    description: 'Build technologies that bring people closer together. Work on cutting-edge machine learning systems and global communication platforms.',
    deadline: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    _id: 'job_5',
    id: 'job_5',
    title: 'Member of Technical Staff - 1 (MTS-1)',
    company: {
      name: 'Adobe Systems India',
      logoUrl: 'https://logo.clearbit.com/adobe.com',
      website: 'https://adobe.com/careers',
      industry: 'Digital Experience & Software',
      location: 'Noida, Uttar Pradesh',
    },
    applyUrl: 'https://adobe.wd5.myworkdayjobs.com/en-US/external_experienced',
    jobType: 'full_time',
    workMode: 'hybrid',
    location: 'Noida, Uttar Pradesh',
    salaryMin: 1500000,
    salaryMax: 2200000,
    minCgpa: 7.5,
    eligibleBranches: ['Computer Science', 'CSE', 'Information Technology', 'ECE'],
    graduationYear: 2025,
    backlogs: 0,
    openings: 8,
    requiredSkills: ['C++', 'JavaScript', 'WebGL', 'Computer Graphics', 'Cloud Services'],
    responsibilities: [
      'Engineer cross-platform creative desktop and web apps for the Creative Cloud family.',
      'Implement real-time rendering algorithms, canvas shaders, and typography engines.',
    ],
    qualifications: [
      'B.Tech Computer Science or related branch with 7.5+ CGPA.',
      'Strong command over modern C++ (C++17/20) and memory management.',
    ],
    selectionProcess: ['Online HackerRank Assessment', 'Technical Round 1', 'Technical Round 2', 'Director Round'],
    description: 'Create the future of creative expression. Help build world-class tools like Photoshop, Illustrator, Premiere Pro, and Adobe Express.',
    deadline: new Date(Date.now() + 38 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    _id: 'job_6',
    id: 'job_6',
    title: 'Associate Software Development Engineer (SDE-1)',
    company: {
      name: 'Flipkart',
      logoUrl: 'https://logo.clearbit.com/flipkart.com',
      website: 'https://flipkartcareers.com',
      industry: 'E-Commerce & Supply Chain',
      location: 'Bangalore, Karnataka',
    },
    applyUrl: 'https://www.flipkartcareers.com/',
    jobType: 'full_time',
    workMode: 'on_site',
    location: 'Bangalore, Karnataka',
    salaryMin: 1400000,
    salaryMax: 2000000,
    minCgpa: 7.0,
    eligibleBranches: ['Computer Science', 'CSE', 'Information Technology'],
    graduationYear: 2025,
    backlogs: 0,
    openings: 18,
    requiredSkills: ['Java', 'Spring Boot', 'Kafka', 'MySQL', 'High Scale Systems'],
    responsibilities: [
      'Develop microservices handling millions of concurrent orders during Big Billion Days.',
      'Implement low-latency distributed caches and event streams via Apache Kafka.',
    ],
    qualifications: [
      'B.Tech CSE / IT Batch 2025 with strong CS core fundamentals.',
      'Experience in Java backend development and REST APIs.',
    ],
    selectionProcess: ['Online Coding Round', 'Problem Solving & DSA', 'Low Level Design', 'Hiring Manager Round'],
    description: 'Power the future of Indian e-commerce. Solve massive-scale problems in logistics, real-time tracking, recommendations, and checkout infrastructure.',
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    _id: 'job_7',
    id: 'job_7',
    title: 'Systems Engineer - Digital & Prime',
    company: {
      name: 'TCS (Tata Consultancy Services)',
      logoUrl: 'https://logo.clearbit.com/tcs.com',
      website: 'https://tcs.com/careers',
      industry: 'IT Services & Consulting',
      location: 'Pune, Maharashtra',
    },
    applyUrl: 'https://www.tcs.com/careers/india',
    jobType: 'full_time',
    workMode: 'on_site',
    location: 'Pune, Maharashtra',
    salaryMin: 750000,
    salaryMax: 1100000,
    minCgpa: 6.5,
    eligibleBranches: ['Computer Science', 'CSE', 'Information Technology', 'ECE', 'ME'],
    graduationYear: 2025,
    backlogs: 0,
    openings: 50,
    requiredSkills: ['Java', 'Spring Boot', 'Angular', 'SQL', 'Cloud Fundamentals'],
    responsibilities: [
      'Develop enterprise banking, retail, and healthcare applications for global clients.',
      'Implement REST APIs, database queries, and responsive web portals.',
    ],
    qualifications: [
      'B.Tech from recognized university with minimum 65% or 6.5 CGPA throughout academics.',
      'Zero active backlogs at the time of joining.',
    ],
    selectionProcess: ['TCS NQT Assessment', 'Technical Interview', 'Managerial Interview', 'HR Discussion'],
    description: 'Join one of the world’s most valuable IT brands. Work with Fortune 500 enterprises on digital modernization and full-stack software development.',
    deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    _id: 'job_8',
    id: 'job_8',
    title: 'Specialist Programmer (SP)',
    company: {
      name: 'Infosys Limited',
      logoUrl: 'https://logo.clearbit.com/infosys.com',
      website: 'https://infosys.com/careers',
      industry: 'IT Services & Consulting',
      location: 'Bangalore, Karnataka',
    },
    applyUrl: 'https://www.infosys.com/careers.html',
    jobType: 'full_time',
    workMode: 'hybrid',
    location: 'Bangalore, Karnataka',
    salaryMin: 800000,
    salaryMax: 1200000,
    minCgpa: 6.5,
    eligibleBranches: ['Computer Science', 'CSE', 'Information Technology', 'ECE'],
    graduationYear: 2025,
    backlogs: 0,
    openings: 35,
    requiredSkills: ['Python', 'Java', 'Data Structures', 'RESTful APIs', 'DevOps'],
    responsibilities: [
      'Architect robust enterprise software solutions for Fortune 500 digital enterprises.',
      'Design REST microservices and automate cloud deployments with CI/CD.',
    ],
    qualifications: [
      'B.Tech CSE/IT/ECE Batch 2025 with strong coding fundamentals.',
      'Proven competitive programming or hackathon participation.',
    ],
    selectionProcess: ['InfyTQ / HackWithInfy Hackathon', 'Advanced Technical Round', 'HR & Role Alignment'],
    description: 'The Specialist Programmer role at Infosys is an elite tech cadre focusing on complex problem-solving and rapid full-stack application development.',
    deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    _id: 'job_9',
    id: 'job_9',
    title: 'Software Engineer I - Marketplace Infrastructure',
    company: {
      name: 'Uber Technologies',
      logoUrl: 'https://logo.clearbit.com/uber.com',
      website: 'https://uber.com/careers',
      industry: 'Mobility & Distributed Tech',
      location: 'Bangalore, Karnataka',
    },
    applyUrl: 'https://www.uber.com/in/en/careers/list/',
    jobType: 'full_time',
    workMode: 'hybrid',
    location: 'Bangalore, Karnataka',
    salaryMin: 2100000,
    salaryMax: 3200000,
    minCgpa: 8.0,
    eligibleBranches: ['Computer Science', 'CSE', 'Information Technology'],
    graduationYear: 2025,
    backlogs: 0,
    openings: 8,
    requiredSkills: ['Go', 'Java', 'Kafka', 'Microservices', 'Distributed Systems', 'Redis'],
    responsibilities: [
      'Develop real-time driver dispatch and dynamic pricing algorithms operating at massive concurrency.',
      'Optimize geo-spatial queries, route calculations, and mapping engines.',
    ],
    qualifications: [
      'B.Tech in Computer Science or related degree with 8.0+ CGPA.',
      'Top-tier competitive programming or data structures background.',
    ],
    selectionProcess: ['Uber CodeSignal Assessment', 'Technical Interview 1', 'Technical Interview 2', 'Hiring Manager Round'],
    description: 'Uber moves the real world. Help build high-scale distributed systems that match riders and drivers in over 70 countries.',
    deadline: new Date(Date.now() + 55 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    _id: 'job_10',
    id: 'job_10',
    title: 'Software Engineering Intern - Summer',
    company: {
      name: 'Google India',
      logoUrl: 'https://logo.clearbit.com/google.com',
      website: 'https://careers.google.com',
      industry: 'Technology & Cloud',
      location: 'Hyderabad, Telangana',
    },
    applyUrl: 'https://www.google.com/about/careers/applications/jobs/results/?q=intern',
    jobType: 'internship',
    workMode: 'hybrid',
    location: 'Hyderabad, Telangana',
    stipend: 95000,
    minCgpa: 8.0,
    eligibleBranches: ['Computer Science', 'CSE', 'Information Technology'],
    graduationYear: 2026,
    backlogs: 0,
    openings: 20,
    requiredSkills: ['Java', 'C++', 'Python', 'Data Structures', 'Algorithms'],
    responsibilities: [
      'Complete a technical project with substantial scope, mentored by a dedicated Google host.',
      'Write clean, tested code and deploy to internal or production environments.',
    ],
    qualifications: [
      'Enrolled in a Bachelor’s program in Computer Science or related field, graduating in 2026.',
      'Strong coding skills in C++, Java, or Python.',
    ],
    selectionProcess: ['Online Technical Challenge', 'Two Technical Coding Interviews on Google Meet'],
    description: 'Join Google as a software engineering intern and work on challenging problems across Search, Maps, Android, and Cloud.',
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
];

export const getStoredUsers = () => {
  try {
    const raw = localStorage.getItem('portal_users');
    if (raw) return JSON.parse(raw);
  } catch {}
  localStorage.setItem('portal_users', JSON.stringify(INITIAL_USERS));
  return INITIAL_USERS;
};

export const saveUser = (user) => {
  const users = getStoredUsers();
  const existingIdx = users.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
  if (existingIdx >= 0) {
    users[existingIdx] = { ...users[existingIdx], ...user };
  } else {
    users.push(user);
  }
  localStorage.setItem('portal_users', JSON.stringify(users));
  return user;
};

export const getStoredJobs = () => {
  try {
    const raw = localStorage.getItem('portal_jobs');
    if (raw) return JSON.parse(raw);
  } catch {}
  localStorage.setItem('portal_jobs', JSON.stringify(INITIAL_JOBS));
  return INITIAL_JOBS;
};

export const getStoredApplications = () => {
  try {
    const raw = localStorage.getItem('portal_applications');
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
};

export const saveApplication = (app) => {
  const apps = getStoredApplications();
  apps.unshift(app);
  localStorage.setItem('portal_applications', JSON.stringify(apps));
  return app;
};

export const getStoredBookmarks = () => {
  try {
    const raw = localStorage.getItem('portal_bookmarks');
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
};

export const saveBookmark = (jobId) => {
  const bms = getStoredBookmarks();
  if (!bms.includes(jobId)) {
    bms.push(jobId);
    localStorage.setItem('portal_bookmarks', JSON.stringify(bms));
  }
  return bms;
};

export const removeBookmark = (jobId) => {
  const bms = getStoredBookmarks().filter((id) => id !== jobId);
  localStorage.setItem('portal_bookmarks', JSON.stringify(bms));
  return bms;
};
