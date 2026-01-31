import apiClient from './apiClient';

export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data)
};

export const userAPI = {
  getProfile: () => apiClient.get('/user/profile'),
  updateProfile: (data) => apiClient.put('/user/profile', data),
  getUsersCount: (filter) => apiClient.get(`/user/count?filter=${filter || ''}`),
  addFamilyMember: (data) => apiClient.post('/user/family', data),
  getFamilyMembers: () => apiClient.get('/user/family'),
  updateFamilyMember: (memberId, data) => apiClient.put(`/user/family/${memberId}`, data),
  deleteFamilyMember: (memberId) => apiClient.delete(`/user/family/${memberId}`)
};
