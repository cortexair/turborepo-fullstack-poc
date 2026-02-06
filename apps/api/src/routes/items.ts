import { FastifyInstance } from 'fastify';
import type { 
  Item, 
  CreateItemInput, 
  UpdateItemInput, 
  ApiResponse,
  PaginationParams 
} from '@repo/shared-types';

// In-memory store for POC
const items: Map<string, Item> = new Map();

export async function itemRoutes(app: FastifyInstance) {
  // List items
  app.get<{ 
    Querystring: PaginationParams; 
    Reply: ApiResponse<Item[]> 
  }>('/', async (request) => {
    const { page = 1, limit = 10 } = request.query;
    const allItems = Array.from(items.values());
    const start = (page - 1) * limit;
    const paginatedItems = allItems.slice(start, start + limit);

    return {
      success: true,
      data: paginatedItems,
      meta: {
        page,
        limit,
        total: allItems.length,
        hasMore: start + limit < allItems.length,
      },
    };
  });

  // Get item by ID
  app.get<{ 
    Params: { id: string }; 
    Reply: ApiResponse<Item> 
  }>('/:id', async (request, reply) => {
    const item = items.get(request.params.id);
    
    if (!item) {
      reply.status(404);
      return {
        success: false,
        error: { code: 'NOT_FOUND', message: 'Item not found' },
      };
    }

    return { success: true, data: item };
  });

  // Create item
  app.post<{ 
    Body: CreateItemInput; 
    Reply: ApiResponse<Item> 
  }>('/', async (request, reply) => {
    const { title, description, status = 'draft' } = request.body;
    
    const id = crypto.randomUUID();
    const now = new Date();
    
    const item: Item = {
      id,
      title,
      description,
      status,
      userId: 'demo-user', // Would come from auth in real app
      createdAt: now,
      updatedAt: now,
    };

    items.set(id, item);
    reply.status(201);
    
    return { success: true, data: item };
  });

  // Update item
  app.patch<{ 
    Params: { id: string }; 
    Body: UpdateItemInput; 
    Reply: ApiResponse<Item> 
  }>('/:id', async (request, reply) => {
    const item = items.get(request.params.id);
    
    if (!item) {
      reply.status(404);
      return {
        success: false,
        error: { code: 'NOT_FOUND', message: 'Item not found' },
      };
    }

    const updated: Item = {
      ...item,
      ...request.body,
      updatedAt: new Date(),
    };

    items.set(request.params.id, updated);
    
    return { success: true, data: updated };
  });

  // Delete item
  app.delete<{ 
    Params: { id: string }; 
    Reply: ApiResponse<{ deleted: boolean }> 
  }>('/:id', async (request, reply) => {
    const existed = items.delete(request.params.id);
    
    if (!existed) {
      reply.status(404);
      return {
        success: false,
        error: { code: 'NOT_FOUND', message: 'Item not found' },
      };
    }

    return { success: true, data: { deleted: true } };
  });
}
