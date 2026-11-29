import api from './api';

export const applicationService = {
  apply: (jobId, data) => api.post(`/applications/jobs/${jobId}/apply`, data),
  getMyApplications: (params) => api.get('/applications/my', { params }),
  getById: (id) => api.get(`/applications/${id}`),
  withdraw: (id) => api.patch(`/applications/${id}/withdraw`),
  getJobApplications: (jobId, params) =>
    api.get(`/applications/jobs/${jobId}`, { params }),
  updateStatus: (id, status, note) =>
    api.patch(`/applications/${id}/status`, { status, note }),
  bulkUpdateStatus: (ids, status) =>
    api.patch('/applications/bulk-status', { ids, status }),
  exportCSV: (jobId) =>
    api.get(`/applications/jobs/${jobId}/export`, { responseType: 'blob' }),
  getTimeline: (id) => api.get(`/applications/${id}/timeline`),
};
