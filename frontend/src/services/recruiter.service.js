import api from './api';

export const recruiterService = {
  getProfile: () => api.get('/recruiters/profile'),
  updateProfile: (data) => api.put('/recruiters/profile', data),
  getDashboard: () => api.get('/recruiters/dashboard'),
  getApplicants: (jobId, params) =>
    api.get(`/recruiters/jobs/${jobId}/applicants`, { params }),
  downloadResume: (applicationId) =>
    api.get(`/recruiters/applications/${applicationId}/resume`, {
      responseType: 'blob',
    }),
};
