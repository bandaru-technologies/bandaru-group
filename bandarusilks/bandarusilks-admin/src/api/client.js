const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

/**
 * Thin fetch wrapper around the Spring Boot backend. Attaches the JWT
 * (if present) as a Bearer token and normalizes error handling so callers
 * just get back parsed JSON or a thrown Error with the backend's message.
 */
async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text; // backend returned plain text (e.g. /api/users/me)
    }
  }

  if (!res.ok) {
    const message = data?.message || `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return data;
}

export const authApi = {
  register: (username, password) =>
    request('/api/auth/register', { method: 'POST', body: { username, password } }),
  login: (username, password) =>
    request('/api/auth/login', { method: 'POST', body: { username, password } }),
  me: (token) => request('/api/users/me', { token }),
};

export const productApi = {
  list: (page = 0, size = 100) => request(`/api/products?page=${page}&size=${size}&sort=newest`),
  categories: () => request('/api/categories'),
  create: (token, body) => request('/api/admin/products', { method: 'POST', body, token }),
  update: (token, id, body) => request(`/api/admin/products/${id}`, { method: 'PUT', body, token }),
  remove: (token, id) => request(`/api/admin/products/${id}`, { method: 'DELETE', token }),
  updateStock: (token, id, stockQuantity) =>
    request(`/api/admin/products/${id}/stock`, { method: 'PUT', body: { stockQuantity }, token }),
};

export const imageApi = {
  // Uploads a file and returns the absolute URL to store on the product.
  upload: async (token, file) => {
    const form = new FormData();
    form.append('file', file);
    const res = await fetch(`${BASE_URL}/api/admin/images`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    });
    if (!res.ok) throw new Error(`Upload failed (${res.status})`);
    const { path } = await res.json();
    return `${BASE_URL}${path}`;
  },
};

export const orderApi = {
  list: (token) => request('/api/admin/orders', { token }),
};

export const statsApi = {
  get: (token) => request('/api/admin/stats', { token }),
};
