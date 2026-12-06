import axios from 'axios';
import {
  getStoredUsers,
  saveUser,
  getStoredJobs,
  getStoredApplications,
  saveApplication,
  getStoredBookmarks,
  saveBookmark,
  removeBookmark,
} from './mockStorage';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// When VITE_API_URL is not set (GitHub Pages / Netlify static demo) use the local
// fallback adapter so every API call resolves instantly with mock data.
// This prevents the 4-second timeout that was logging users out and causing white screens.
const IS_DEMO_MODE = !import.meta.env.VITE_API_URL;

// ---------------------------------------------------------------------------
// Client-side fallback: returns mock data for every endpoint
// ---------------------------------------------------------------------------
const handleFallback = (config) => {
  const url = config.url || '';
  const method = (config.method || 'get').toLowerCase();
  let body = {};
  try {
    if (config.data) {
      body = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
    }
  } catch {}

  // 1. Auth Register
  if (url.includes('/auth/register') && method === 'post') {
    const newUser = {
      id: 'user_' + Date.now(),
      _id: 'user_' + Date.now(),
      name: body.name || 'Student User',
      email: body.email,
      role: body.role || 'student',
      registrationNumber: body.registrationNumber || 'REG' + Math.floor(Math.random() * 100000),
      graduationYear: body.graduationYear || 2025,
      branch: body.branch || 'Computer Science',
      cgpa: 8.5,
    };
    saveUser(newUser);
    localStorage.setItem('portal_current_user', JSON.stringify(newUser));
    return {
      data: {
        success: true,
        message: 'Registration successful',
        data: { user: newUser, accessToken: 'demo-jwt-token-' + Date.now() },
      },
    };
  }

  // 2. Auth Login
  if (url.includes('/auth/login') && method === 'post') {
    const users = getStoredUsers();
    let user = users.find((u) => u.email?.toLowerCase() === body.email?.toLowerCase());
    if (!user) {
      // Auto-create for seamless evaluation
      user = {
        id: 'user_' + Date.now(),
        _id: 'user_' + Date.now(),
        name: body.email.split('@')[0],
        email: body.email,
        role: body.email.includes('recruiter')
          ? 'recruiter'
          : body.email.includes('admin')
          ? 'admin'
          : 'student',
        registrationNumber: 'REG' + Math.floor(Math.random() * 100000),
        graduationYear: 2025,
        branch: 'Computer Science',
        cgpa: 8.5,
      };
      saveUser(user);
    }
    localStorage.setItem('portal_current_user', JSON.stringify(user));
    return {
      data: {
        success: true,
        message: 'Login successful',
        data: { user, accessToken: 'demo-jwt-token-' + Date.now() },
      },
    };
  }

  // 3. Auth Me — ALWAYS return a valid user to prevent session loss in demo mode
  if (url.includes('/auth/me')) {
    let user;
    try {
      user = JSON.parse(localStorage.getItem('portal_current_user'));
    } catch {}
    if (!user) {
      // Fall back to first seeded demo user
      const allUsers = getStoredUsers();
      user = allUsers[0] || {
        id: 'user_student_1',
        _id: 'user_student_1',
        name: 'Demo Student',
        email: 'student@demo.com',
        role: 'student',
      };
    }
    return {
      data: {
        success: true,
        data: {
          user,
          profile: {
            user,
            registrationNumber: user.registrationNumber || 'CSE2021001',
            branch: user.branch || 'Computer Science',
            cgpa: user.cgpa || 8.75,
            graduationYear: user.graduationYear || 2025,
            backlogs: 0,
            skills: ['React', 'Node.js', 'MongoDB', 'Python', 'JavaScript'],
            resumeUrl: '/sample-resume.pdf',
          },
        },
      },
    };
  }

  // 4. Auth Logout
  if (url.includes('/auth/logout')) {
    localStorage.removeItem('portal_current_user');
    return { data: { success: true, message: 'Logged out' } };
  }

  // 5. Jobs List
  if (url.includes('/jobs') && method === 'get' && !url.match(/\/jobs\/[\w-]+$/)) {
    const allJobs = getStoredJobs();
    const params = config.params || {};
    let filtered = [...allJobs];

    if (params.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company?.name?.toLowerCase().includes(q) ||
          j.requiredSkills?.some((s) => s.toLowerCase().includes(q))
      );
    }
    if (params.company) {
      filtered = filtered.filter((j) =>
        j.company?.name?.toLowerCase().includes(params.company.toLowerCase())
      );
    }
    if (params.jobType) {
      filtered = filtered.filter((j) => j.jobType === params.jobType);
    }
    if (params.workMode) {
      filtered = filtered.filter((j) => j.workMode === params.workMode);
    }
    if (params.minSalary) {
      filtered = filtered.filter(
        (j) => (j.salaryMin || j.stipend || 0) >= parseFloat(params.minSalary)
      );
    }
    if (params.sortBy === 'salary') {
      filtered.sort((a, b) => (b.salaryMax || 0) - (a.salaryMax || 0));
    } else if (params.sortBy === 'deadline') {
      filtered.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    }

    return {
      data: {
        success: true,
        data: filtered,
        pagination: { total: filtered.length, page: 1, limit: 30 },
      },
    };
  }

  // 6. Job Detail
  const jobMatch = url.match(/\/jobs\/([\w-]+)$/);
  if (jobMatch && method === 'get') {
    const jobId = jobMatch[1];
    const job =
      getStoredJobs().find((j) => j._id === jobId || j.id === jobId) || getStoredJobs()[0];
    return { data: { success: true, data: job } };
  }

  // 7. Bookmarks
  if (url.includes('/students/bookmarks') && method === 'get') {
    const bookmarkedIds = getStoredBookmarks();
    const jobs = getStoredJobs().filter((j) => bookmarkedIds.includes(j._id || j.id));
    return {
      data: {
        success: true,
        data: jobs.map((job) => ({ _id: 'bm_' + job._id, job })),
      },
    };
  }
  if (url.includes('/students/bookmarks') && method === 'post') {
    const parts = url.split('/');
    saveBookmark(parts[parts.length - 1]);
    return { data: { success: true, message: 'Job bookmarked' } };
  }
  if (url.includes('/students/bookmarks') && method === 'delete') {
    const parts = url.split('/');
    removeBookmark(parts[parts.length - 1]);
    return { data: { success: true, message: 'Bookmark removed' } };
  }

  // 8. Applications
  if (url.includes('/applications') && method === 'post') {
    const jobId = body.job || url.split('/')[url.split('/').length - 2];
    const job =
      getStoredJobs().find((j) => j._id === jobId || j.id === jobId) || getStoredJobs()[0];
    const newApp = {
      _id: 'app_' + Date.now(),
      job,
      status: 'applied',
      appliedAt: new Date().toISOString(),
      coverLetter: body.coverLetter || '',
    };
    saveApplication(newApp);
    return {
      data: {
        success: true,
        message: 'Application submitted successfully',
        data: newApp,
      },
    };
  }
  if (url.includes('/applications/my') || (url.includes('/applications') && method === 'get')) {
    const apps = getStoredApplications();
    return {
      data: {
        success: true,
        data: apps,
        pagination: { total: apps.length },
      },
    };
  }

  // 9. Student Profile
  if (url.includes('/students/profile') && method === 'get') {
    let user;
    try {
      user = JSON.parse(localStorage.getItem('portal_current_user'));
    } catch {}
    if (!user) user = getStoredUsers()[0];
    return {
      data: {
        success: true,
        data: {
          user,
          registrationNumber: user.registrationNumber || 'CSE2021001',
          branch: user.branch || 'Computer Science',
          cgpa: user.cgpa || 8.75,
          graduationYear: user.graduationYear || 2025,
          backlogs: 0,
          skills: ['React', 'Node.js', 'MongoDB', 'Python', 'Tailwind', 'JavaScript'],
          resumeUrl: '/sample-resume.pdf',
          resumeOriginalName: 'Resume.pdf',
        },
      },
    };
  }
  if (url.includes('/students/profile') && method === 'put') {
    return {
      data: {
        success: true,
        message: 'Profile updated successfully',
        data: body,
      },
    };
  }

  // 10. Interviews
  if (url.includes('/interviews')) {
    return { data: { success: true, data: [] } };
  }

  // Default empty success
  return { data: { success: true, data: [] } };
};

// ---------------------------------------------------------------------------
// Axios instance
// ---------------------------------------------------------------------------
const demoAdapter = async (config) => {
  // Simulate a tiny async tick so React state updates work correctly
  await new Promise((r) => setTimeout(r, 0));
  const result = handleFallback(config);
  return {
    data: result.data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
    request: {},
  };
};

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
  timeout: IS_DEMO_MODE ? 1500 : 30000,
  ...(IS_DEMO_MODE && { adapter: demoAdapter }),
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    // If Network Error or connection refused (happens when local backend is unreachable):
    const isNetworkError =
      error.message === 'Network Error' ||
      error.code === 'ERR_NETWORK' ||
      error.code === 'ECONNABORTED' ||
      !error.response;

    if (IS_DEMO_MODE && isNetworkError && error.config) {
      console.warn('Backend server offline or unreachable. Using seamless client-side storage fallback.');
      return Promise.resolve(handleFallback(error.config));
    }

    const message = error.response?.data?.message || error.message || 'Something went wrong';
    error.message = message;

    if (
      error.response?.status === 401 &&
      !error.config?.url?.includes('/auth/login') &&
      !error.config?.url?.includes('/auth/register')
    ) {
      localStorage.removeItem('token');
      window.location.hash = '#/login';
    }
    return Promise.reject(error);
  }
);

export default api;
