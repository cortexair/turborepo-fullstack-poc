import type {
  User,
  Item,
  CreateUserInput,
  UpdateUserInput,
  CreateItemInput,
  UpdateItemInput,
  ApiResponse,
  PaginationParams,
  isApiError,
} from '@repo/shared-types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  return response.json();
}

// User API
export const usersApi = {
  list: (params?: PaginationParams) => {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return fetchApi<User[]>(`/users${query ? `?${query}` : ''}`);
  },
  
  get: (id: string) => fetchApi<User>(`/users/${id}`),
  
  create: (data: CreateUserInput) =>
    fetchApi<User>('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  update: (id: string, data: UpdateUserInput) =>
    fetchApi<User>(`/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  
  delete: (id: string) =>
    fetchApi<{ deleted: boolean }>(`/users/${id}`, {
      method: 'DELETE',
    }),
};

// Items API
export const itemsApi = {
  list: (params?: PaginationParams) => {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return fetchApi<Item[]>(`/items${query ? `?${query}` : ''}`);
  },
  
  get: (id: string) => fetchApi<Item>(`/items/${id}`),
  
  create: (data: CreateItemInput) =>
    fetchApi<Item>('/items', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  update: (id: string, data: UpdateItemInput) =>
    fetchApi<Item>(`/items/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  
  delete: (id: string) =>
    fetchApi<{ deleted: boolean }>(`/items/${id}`, {
      method: 'DELETE',
    }),
};

// Health API
export const healthApi = {
  check: () => fetchApi<{ status: string; timestamp: string }>('/health'),
};
