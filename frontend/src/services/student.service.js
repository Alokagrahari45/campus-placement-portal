import api from './api';

export const studentService = {
  getProfile: () => api.get('/students/profile'),
  updateProfile: (data) => api.put('/students/profile', data),
  updatePersonal: (data) => api.put('/students/profile/personal', data),
  updateEducation: (data) => api.put('/students/profile/education', data),
  updateSkills: (skills) => api.put('/students/profile/skills', { skills }),
  addProject: (data) => api.post('/students/profile/projects', data),
  updateProject: (id, data) => api.put(`/students/profile/projects/${id}`, data),
  deleteProject: (id) => api.delete(`/students/profile/projects/${id}`),
  addCertification: (data) => api.post('/students/profile/certifications', data),
  updateCertification: (id, data) =>
    api.put(`/students/profile/certifications/${id}`, data),
  deleteCertification: (id) => api.delete(`/students/profile/certifications/${id}`),
  uploadResume: (formData) =>
    api.post('/students/profile/resume', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getResume: () => api.get('/students/profile/resume'),
  getBookmarks: () => api.get('/students/bookmarks'),
  addBookmark: (jobId) => api.post(`/students/bookmarks/${jobId}`),
  removeBookmark: (jobId) => api.delete(`/students/bookmarks/${jobId}`),
  getInterviews: () => api.get('/students/interviews'),
  getDashboard: () => api.get('/students/dashboard'),
  getAll: (params) => api.get('/students', { params }),
  getById: (id) => api.get(`/students/${id}`),
};
