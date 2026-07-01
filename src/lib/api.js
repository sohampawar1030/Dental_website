const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }

  return data;
}

export const api = {
  signUp: (username, password, phone, fullName, email) =>
    request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ username, password, phone, fullName, email }),
    }),

  signIn: (username, password) =>
    request('/auth/signin', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  getSession: () => request('/auth/session'),

  signOut: () => {
    localStorage.removeItem('token');
  },

  getMyAppointments: () => request('/appointments/my'),

  createAppointment: (data) =>
    request('/appointments', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  cancelAppointment: (id) =>
    request(`/appointments/${id}/cancel`, { method: 'PATCH' }),

  getAllAppointments: () => request('/appointments'),

  updateAppointmentStatus: (id, status) =>
    request(`/appointments/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  updateAppointment: (id, data) =>
    request(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteAppointment: (id) =>
    request(`/appointments/${id}`, { method: 'DELETE' }),

  adminCreateAppointment: (data) =>
    request('/appointments/admin-create', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};
