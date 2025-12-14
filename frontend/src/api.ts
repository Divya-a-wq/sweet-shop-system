import type { Sweet, User } from './types';

const API_URL: string =
  (import.meta as any).env?.VITE_API_URL ?? 'http://localhost:3000/api';

async function request<T>(
  path: string,
  opts: {
    method?: string;
    token?: string | null;
    body?: unknown;
  } = {},
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: opts.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(opts.token ? { Authorization: `Bearer ${opts.token}` } : {}),
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `Request failed (${res.status})`);
  }

  return (await res.json()) as T;
}

export async function register(email: string, password: string) {
  return request<{ user: User; accessToken: string }>('/auth/register', {
    method: 'POST',
    body: { email, password },
  });
}

export async function login(email: string, password: string) {
  return request<{ user: User; accessToken: string }>('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
}

export async function listSweets(token: string) {
  return request<Sweet[]>('/sweets', { token });
}

export async function searchSweets(
  token: string,
  params: { name?: string; category?: string; minPriceCents?: number; maxPriceCents?: number },
) {
  const sp = new URLSearchParams();
  if (params.name) sp.set('name', params.name);
  if (params.category) sp.set('category', params.category);
  if (params.minPriceCents !== undefined) sp.set('minPriceCents', String(params.minPriceCents));
  if (params.maxPriceCents !== undefined) sp.set('maxPriceCents', String(params.maxPriceCents));

  const q = sp.toString();
  return request<Sweet[]>(`/sweets/search${q ? `?${q}` : ''}`, { token });
}

export async function purchaseSweet(token: string, sweetId: string, amount = 1) {
  return request<Sweet>(`/sweets/${sweetId}/purchase`, {
    method: 'POST',
    token,
    body: { amount },
  });
}

export async function createSweet(token: string, sweet: Omit<Sweet, 'id'>) {
  return request<Sweet>('/sweets', { method: 'POST', token, body: sweet });
}

export async function updateSweet(token: string, id: string, patch: Partial<Omit<Sweet, 'id'>>) {
  return request<Sweet>(`/sweets/${id}`, { method: 'PUT', token, body: patch });
}

export async function deleteSweet(token: string, id: string) {
  return request<Sweet>(`/sweets/${id}`, { method: 'DELETE', token });
}

export async function restockSweet(token: string, id: string, amount: number) {
  return request<Sweet>(`/sweets/${id}/restock`, {
    method: 'POST',
    token,
    body: { amount },
  });
}
