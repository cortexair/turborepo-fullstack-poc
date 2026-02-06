// User types
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserInput {
  email: string;
  name: string;
  password: string;
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: ResponseMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface ResponseMeta {
  page?: number;
  limit?: number;
  total?: number;
  hasMore?: boolean;
}

// Pagination
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Auth types
export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface AuthUser extends Omit<User, 'createdAt' | 'updatedAt'> {
  tokens: AuthTokens;
}

// Item types (example domain entity)
export interface Item {
  id: string;
  title: string;
  description: string;
  status: ItemStatus;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ItemStatus = 'draft' | 'active' | 'archived';

export interface CreateItemInput {
  title: string;
  description: string;
  status?: ItemStatus;
}

export interface UpdateItemInput {
  title?: string;
  description?: string;
  status?: ItemStatus;
}

// Type guards
export function isApiError(response: ApiResponse<unknown>): response is ApiResponse<never> & { error: ApiError } {
  return !response.success && response.error !== undefined;
}

// Utility types
export type WithId<T> = T & { id: string };
export type WithTimestamps<T> = T & { createdAt: Date; updatedAt: Date };
