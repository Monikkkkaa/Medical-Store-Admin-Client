import api from './api';

export const medicineService = {
  getMedicines: async (params = {}) => {
    const response = await api.get('/medicines', { params });
    return response.data;
  },

  getMedicineById: async (id) => {
    const response = await api.get(`/medicines/${id}`);
    return response.data;
  },

  createMedicine: async (formData) => {
    const response = await api.post('/medicines', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  updateMedicine: async (id, formData) => {
    const response = await api.put(`/medicines/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  deleteMedicine: async (id) => {
    const response = await api.delete(`/medicines/${id}`);
    return response.data;
  },
};