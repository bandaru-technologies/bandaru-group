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
      data = text;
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

export const catalogApi = {
  categories: () => request('/api/categories'),
  products: ({ category, search, page = 0, size = 12, sort } = {}) => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (search) params.set('search', search);
    if (sort) params.set('sort', sort);
    params.set('page', page);
    params.set('size', size);
    return request(`/api/products?${params.toString()}`);
  },
  featured: () => request('/api/products/featured'),
  bySlug: (slug) => request(`/api/products/${slug}`),
};

export const wishlistApi = {
  list: (token) => request('/api/wishlist', { token }),
  add: (token, productId) => request(`/api/wishlist/${productId}`, { method: 'PUT', token }),
  remove: (token, productId) => request(`/api/wishlist/${productId}`, { method: 'DELETE', token }),
};

export const reviewApi = {
  list: (slug) => request(`/api/products/${slug}/reviews`),
  submit: (token, slug, rating, comment) =>
    request(`/api/products/${slug}/reviews`, { method: 'POST', token, body: { rating, comment } }),
};

export const cartApi = {
  get: (token) => request('/api/cart', { token }),
  addItem: (token, productId, quantity) =>
    request('/api/cart/items', { method: 'POST', token, body: { productId, quantity } }),
  updateItem: (token, productId, quantity) =>
    request(`/api/cart/items/${productId}`, { method: 'PUT', token, body: { quantity } }),
  removeItem: (token, productId) =>
    request(`/api/cart/items/${productId}`, { method: 'DELETE', token }),
  clear: (token) => request('/api/cart', { method: 'DELETE', token }),
};

export const addressApi = {
  list: (token) => request('/api/addresses', { token }),
  create: (token, address) => request('/api/addresses', { method: 'POST', token, body: address }),
};

export const orderApi = {
  create: (token, payload) => request('/api/orders', { method: 'POST', token, body: payload }),
  verify: (token, payload) => request('/api/orders/verify', { method: 'POST', token, body: payload }),
  list: (token) => request('/api/orders', { token }),
  get: (token, id) => request(`/api/orders/${id}`, { token }),
};
