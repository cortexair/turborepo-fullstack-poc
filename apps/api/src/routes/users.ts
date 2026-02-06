import { FastifyInstance } from 'fastify';
import type { 
  User, 
  CreateUserInput, 
  UpdateUserInput, 
  ApiResponse,
  PaginationParams 
} from '@repo/shared-types';

// In-memory store for POC
const users: Map<string, User> = new Map();

export async function userRoutes(app: FastifyInstance) {
  // List users
  app.get<{ 
    Querystring: PaginationParams; 
    Reply: ApiResponse<User[]> 
  }>('/', async (request) => {
    const { page = 1, limit = 10 } = request.query;
    const allUsers = Array.from(users.values());
    const start = (page - 1) * limit;
    const paginatedUsers = allUsers.slice(start, start + limit);

    return {
      success: true,
      data: paginatedUsers,
      meta: {
        page,
        limit,
        total: allUsers.length,
        hasMore: start + limit < allUsers.length,
      },
    };
  });

  // Get user by ID
  app.get<{ 
    Params: { id: string }; 
    Reply: ApiResponse<User> 
  }>('/:id', async (request, reply) => {
    const user = users.get(request.params.id);
    
    if (!user) {
      reply.status(404);
      return {
        success: false,
        error: { code: 'NOT_FOUND', message: 'User not found' },
      };
    }

    return { success: true, data: user };
  });

  // Create user
  app.post<{ 
    Body: CreateUserInput; 
    Reply: ApiResponse<User> 
  }>('/', async (request, reply) => {
    const { email, name } = request.body;
    
    const id = crypto.randomUUID();
    const now = new Date();
    
    const user: User = {
      id,
      email,
      name,
      createdAt: now,
      updatedAt: now,
    };

    users.set(id, user);
    reply.status(201);
    
    return { success: true, data: user };
  });

  // Update user
  app.patch<{ 
    Params: { id: string }; 
    Body: UpdateUserInput; 
    Reply: ApiResponse<User> 
  }>('/:id', async (request, reply) => {
    const user = users.get(request.params.id);
    
    if (!user) {
      reply.status(404);
      return {
        success: false,
        error: { code: 'NOT_FOUND', message: 'User not found' },
      };
    }

    const updated: User = {
      ...user,
      ...request.body,
      updatedAt: new Date(),
    };

    users.set(request.params.id, updated);
    
    return { success: true, data: updated };
  });

  // Delete user
  app.delete<{ 
    Params: { id: string }; 
    Reply: ApiResponse<{ deleted: boolean }> 
  }>('/:id', async (request, reply) => {
    const existed = users.delete(request.params.id);
    
    if (!existed) {
      reply.status(404);
      return {
        success: false,
        error: { code: 'NOT_FOUND', message: 'User not found' },
      };
    }

    return { success: true, data: { deleted: true } };
  });
}
