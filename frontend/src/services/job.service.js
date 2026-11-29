import api from './api';

export const jobService = {
  getAll: (params) => api.get('/jobs', { params }),
  getById: (id) => api.get(`/jobs/${id}`),
  create: (data) => api.post('/jobs', data),
  update: (id, data) => api.put(`/jobs/${id}`, data),
  delete: (id) => api.delete(`/jobs/${id}`),
  approve: (id) => api.patch(`/jobs/${id}/approve`),
  reject: (id, reason) => api.patch(`/jobs/${id}/reject`, { reason }),
  getRecruiterJobs: (params) => api.get('/jobs/my-jobs', { params }),
  getPendingApprovals: (params) => api.get('/jobs/pending', { params }),
  checkEligibility: (id) => api.get(`/jobs/${id}/eligibility`),
};
