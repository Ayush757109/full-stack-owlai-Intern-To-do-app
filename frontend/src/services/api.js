// ─── API Service ──────────────────────────────────────────────────────────────
const API = (() => {
  const BASE_URL = 'http://localhost:5000/api';

  const request = async (endpoint, options = {}) => {
    const url = `${BASE_URL}${endpoint}`;
    const config = {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error ${response.status}`);
      }
      return data;
    } catch (error) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Cannot connect to server. Make sure the backend is running on port 5000.');
      }
      throw error;
    }
  };

  return {
    // Health
    health: () => request('/health'),

    // Tasks
    getTasks: (params = {}) => {
      const query = new URLSearchParams(
        Object.fromEntries(Object.entries(params).filter(([_, v]) => v !== '' && v != null))
      ).toString();
      return request(`/tasks${query ? '?' + query : ''}`);
    },

    getTask: (id) => request(`/tasks/${id}`),

    createTask: (data) =>
      request('/tasks', { method: 'POST', body: JSON.stringify(data) }),

    updateTask: (id, data) =>
      request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

    updateStatus: (id, status) =>
      request(`/tasks/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),

    deleteTask: (id) => request(`/tasks/${id}`, { method: 'DELETE' }),

    clearCompleted: () => request('/tasks/bulk/completed', { method: 'DELETE' }),

    getStats: () => request('/tasks/stats/summary'),
  };
})();
