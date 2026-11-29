import api from './api';

export const interviewService = {
  schedule: (data) => api.post('/interviews', data),
  getAll: (params) => api.get('/interviews', { params }),
  getById: (id) => api.get(`/interviews/${id}`),
  update: (id, data) => api.put(`/interviews/${id}`, data),
  cancel: (id, reason) => api.patch(`/interviews/${id}/cancel`, { reason }),
  getStudentInterviews: () => api.get('/interviews/student'),
  getRecruiterInterviews: (params) => api.get('/interviews/recruiter', { params }),
};
