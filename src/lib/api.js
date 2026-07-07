// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// export const generatePassword = () => {
//   const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#$';
//   let password = '';
//   for (let i = 0; i < 10; i++) {
//     password += chars.charAt(Math.floor(Math.random() * chars.length));
//   }
//   return password;
// };

// export const generateEmail = (name, role) => {
//   const clean = name.toLowerCase().replace(/\s+/g, '.').replace(/[^a-z.]/g, '');
//   const rand = Math.floor(Math.random() * 999) + 1;
//   return `${clean}.${role}${rand}@mindcare.com`;
// };

// class ApiError extends Error {
//   constructor(message) {
//     super(message);
//     this.name = 'ApiError';
//   }
// }

// async function request(endpoint, options = {}) {
//   const url = `${API_BASE_URL}${endpoint}`;

//   const headers = {
//     'Content-Type': 'application/json',
//     'Accept': 'application/json',
//     ...options.headers,
//   };

//   const response = await fetch(url, {
//     ...options,
//     headers,
//   });

//   const data = await response.json();

//   if (!response.ok || !data.success) {
//     throw new ApiError(data.message || 'An error occurred');
//   }

//   return data.data;
// }

// // Auth API
// export const authApi = {
//   login: async (email, password, role) => {
//     return request('/auth/login', {
//       method: 'POST',
//       body: JSON.stringify({ email, password, role }),
//     });
//   },

//   changePassword: async (userId, role, currentPassword, newPassword) => {
//     return request('/auth/change-password', {
//       method: 'POST',
//       body: JSON.stringify({
//         user_id: userId,
//         role,
//         current_password: currentPassword,
//         new_password: newPassword,
//       }),
//     });
//   },
// };

// // Admin API
// export const adminApi = {
//   getDashboard: async () => {
//     return request('/admins/dashboard');
//   },

//   getAll: async () => request('/admins'),
//   getById: async (id) => request(`/admins/${id}`),
//   create: async (data) =>
//     request('/admins', { method: 'POST', body: JSON.stringify(data) }),
//   update: async (id, data) =>
//     request(`/admins/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
//   delete: async (id) =>
//     request(`/admins/${id}`, { method: 'DELETE' }),
// };

// // Therapist API
// export const therapistApi = {
//   getAll: async () => request('/therapists'),
//   getById: async (id) => request(`/therapists/${id}`),
//   create: async (data) =>
//     request('/therapists', { method: 'POST', body: JSON.stringify(data) }),
//   update: async (id, data) =>
//     request(`/therapists/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
//   delete: async (id) =>
//     request(`/therapists/${id}`, { method: 'DELETE' }),
//   getPatients: async (id) =>
//     request(`/therapists/${id}/patients`),
//   getSessions: async (id, from, to) => {
//     const params = new URLSearchParams();
//     if (from) params.append('from', from);
//     if (to) params.append('to', to);
//     return request(`/therapists/${id}/sessions?${params.toString()}`);
//   },
//   getDashboard: async (id) =>
//     request(`/therapists/${id}/dashboard`),
// };

// // Patient API
// export const patientApi = {
//   getAll: async () => request('/patients'),
//   getById: async (id) => request(`/patients/${id}`),
//   create: async (data) =>
//     request('/patients', { method: 'POST', body: JSON.stringify(data) }),
//   update: async (id, data) =>
//     request(`/patients/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
//   delete: async (id) =>
//     request(`/patients/${id}`, { method: 'DELETE' }),
//   assignTherapist: async (patientId, therapistId) =>
//     request(`/patients/${patientId}/assign-therapist`, {
//       method: 'POST',
//       body: JSON.stringify({ therapist_id: therapistId }),
//     }),
//   getSessions: async (id) =>
//     request(`/patients/${id}/sessions`),
//   getWellbeing: async (id) =>
//     request(`/patients/${id}/wellbeing`),
//   getDashboard: async (id) =>
//     request(`/patients/${id}/dashboard`),
//   getUnassigned: async () => request('/patients/unassigned'),
//   getByTherapist: async (therapistId) =>
//     request(`/patients/therapist/${therapistId}`),
// };

// // Session API
// export const sessionApi = {
//   getAll: async (filters) => {
//     const params = new URLSearchParams();
//     if (filters?.patient_id) params.append('patient_id', String(filters.patient_id));
//     if (filters?.therapist_id) params.append('therapist_id', String(filters.therapist_id));
//     if (filters?.from) params.append('from', filters.from);
//     if (filters?.to) params.append('to', filters.to);
//     return request(`/sessions?${params.toString()}`);
//   },
//   getById: async (id) => request(`/sessions/${id}`),
//   create: async (data) =>
//     request('/sessions', { method: 'POST', body: JSON.stringify(data) }),
//   update: async (id, data) =>
//     request(`/sessions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
//   delete: async (id) =>
//     request(`/sessions/${id}`, { method: 'DELETE' }),
//   getStats: async () =>
//     request('/sessions/stats'),
// };

// // Wellbeing API
// export const wellbeingApi = {
//   getAll: async (filters) => {
//     const params = new URLSearchParams();
//     if (filters?.patient_id) params.append('patient_id', String(filters.patient_id));
//     if (filters?.from) params.append('from', filters.from);
//     if (filters?.to) params.append('to', filters.to);
//     return request(`/wellbeing?${params.toString()}`);
//   },
//   getById: async (id) => request(`/wellbeing/${id}`),
//   create: async (data) =>
//     request('/wellbeing', { method: 'POST', body: JSON.stringify(data) }),
//   update: async (id, data) =>
//     request(`/wellbeing/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
//   delete: async (id) =>
//     request(`/wellbeing/${id}`, { method: 'DELETE' }),
//   getToday: async (patientId) =>
//     request(`/wellbeing/patient/${patientId}/today`),
//   getStats: async (patientId) =>
//     request(`/wellbeing/patient/${patientId}/stats`),
// };

// export { ApiError };

const RAW_API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const API_BASE_URL = RAW_API_BASE_URL.replace(/\/+$/, '').replace(/\/api$/, '');
const SANCTUM_URL = API_BASE_URL;

export const generatePassword = () => {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#$';
  let password = '';
  for (let i = 0; i < 10; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
};

export const generateEmail = (name, role) => {
  const clean = name.toLowerCase().replace(/\s+/g, '.').replace(/[^a-z.]/g, '');
  const rand = Math.floor(Math.random() * 999) + 1;
  return `${clean}.${role}${rand}@mindcare.com`;
};

class ApiError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ApiError';
  }
}

const buildUrl = (endpoint) => {
  if (!endpoint) return API_BASE_URL;
  if (/^https?:\/\//i.test(endpoint)) return endpoint;
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  // In dev, use relative paths so Vite's proxy can forward requests to the backend (avoids CORS).
  if (import.meta.env.DEV) {
    return normalizedEndpoint.startsWith('/api/') ? normalizedEndpoint : `/api${normalizedEndpoint}`;
  }

  if (normalizedEndpoint.startsWith('/api/')) {
    return `${API_BASE_URL}${normalizedEndpoint}`;
  }

  return `${API_BASE_URL}/api${normalizedEndpoint}`;
};

async function request(endpoint, options = {}) {
  const url = buildUrl(endpoint);

  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || (data.success !== undefined && !data.success)) {
    throw new ApiError(data.message || 'An error occurred');
  }

  return data.data !== undefined ? data.data : data;
}

// Auth API
export const authApi = {
  login: async (email, password) => {
    // Skip Sanctum CSRF cookie fetch to avoid CORS issues in local dev; call login directly.
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  changePassword: async (userId, role, currentPassword, newPassword) => {
    return request('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({
        user_id: userId,
        role,
        current_password: currentPassword,
        new_password: newPassword,
      }),
    });
  },
};

// Admin API
export const adminApi = {
  getDashboard: async () => request('/admins/dashboard'),
  getAll: async () => request('/admins'),
  getById: async (id) => request(`/admins/${id}`),
  create: async (data) => request('/admins', { method: 'POST', body: JSON.stringify(data) }),
  update: async (id, data) => request(`/admins/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: async (id) => request(`/admins/${id}`, { method: 'DELETE' }),
};

// Therapist API
export const therapistApi = {
  getAll: async () => request('/therapists'),
  getById: async (id) => request(`/therapists/${id}`),
  create: async (data) => request('/therapists', { method: 'POST', body: JSON.stringify(data) }),
  update: async (id, data) => request(`/therapists/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: async (id) => request(`/therapists/${id}`, { method: 'DELETE' }),
  getPatients: async (id) => request(`/therapists/${id}/patients`),
  getSessions: async (id, from, to) => {
    const params = new URLSearchParams();
    if (from) params.append('from', from);
    if (to) params.append('to', to);
    return request(`/therapists/${id}/sessions?${params.toString()}`);
  },
  getDashboard: async (id) => request(`/therapists/${id}/dashboard`),
};

// Patient API
export const patientApi = {
  getAll: async () => request('/patients'),
  getById: async (id) => request(`/patients/${id}`),
  create: async (data) => request('/patients', { method: 'POST', body: JSON.stringify(data) }),
  update: async (id, data) => request(`/patients/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: async (id) => request(`/patients/${id}`, { method: 'DELETE' }),
  assignTherapist: async (patientId, therapistId) =>
    request(`/patients/${patientId}/assign-therapist`, {
      method: 'POST',
      body: JSON.stringify({ therapist_id: therapistId }),
    }),
  getSessions: async (id) => request(`/patients/${id}/sessions`),
  getWellbeing: async (id) => request(`/patients/${id}/wellbeing`),
  getDashboard: async (id) => request(`/patients/${id}/dashboard`),
  getUnassigned: async () => request('/patients/unassigned'),
  getByTherapist: async (therapistId) => request(`/patients/therapist/${therapistId}`),
};

// Session API
export const sessionApi = {
  getAll: async (filters) => {
    const params = new URLSearchParams();
    if (filters?.patient_id) params.append('patient_id', String(filters.patient_id));
    if (filters?.therapist_id) params.append('therapist_id', String(filters.therapist_id));
    if (filters?.from) params.append('from', filters.from);
    if (filters?.to) params.append('to', filters.to);
    return request(`/sessions?${params.toString()}`);
  },
  getById: async (id) => request(`/sessions/${id}`),
  create: async (data) => request('/sessions', { method: 'POST', body: JSON.stringify(data) }),
  update: async (id, data) => request(`/sessions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: async (id) => request(`/sessions/${id}`, { method: 'DELETE' }),
  getStats: async () => request('/sessions/stats'),
};

// Wellbeing API
export const wellbeingApi = {
  getAll: async (filters) => {
    const params = new URLSearchParams();
    if (filters?.patient_id) params.append('patient_id', String(filters.patient_id));
    if (filters?.from) params.append('from', filters.from);
    if (filters?.to) params.append('to', filters.to);
    return request(`/wellbeing?${params.toString()}`);
  },
  getById: async (id) => request(`/wellbeing/${id}`),
  create: async (data) => request('/wellbeing', { method: 'POST', body: JSON.stringify(data) }),
  update: async (id, data) => request(`/wellbeing/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: async (id) => request(`/wellbeing/${id}`, { method: 'DELETE' }),
  getToday: async (patientId) => request(`/wellbeing/patient/${patientId}/today`),
  getStats: async (patientId) => request(`/wellbeing/patient/${patientId}/stats`),
};

export { ApiError };