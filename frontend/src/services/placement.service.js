import api from './api';

export const placementService = {
  getDashboard: () => api.get('/placement/dashboard'),
  getApprovals: (params) => api.get('/placement/approvals', { params }),
  approveJob: (id) => api.patch(`/placement/approvals/${id}/approve`),
  rejectJob: (id, reason) =>
    api.patch(`/placement/approvals/${id}/reject`, { reason }),
  getDrives: (params) => api.get('/placement/drives', { params }),
  createDrive: (data) => api.post('/placement/drives', data),
  updateDrive: (id, data) => api.put(`/placement/drives/${id}`, data),
  deleteDrive: (id) => api.delete(`/placement/drives/${id}`),
  getReports: (params) => api.get('/placement/reports', { params }),
  exportReport: (params) =>
    api.get('/placement/reports/export', { params, responseType: 'blob' }),
  getStudents: (params) => api.get('/placement/students', { params }),
};
