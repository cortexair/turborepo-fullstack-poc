import Fastify, { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import { userRoutes } from './routes/users.js';
import { itemRoutes } from './routes/items.js';
import { healthRoutes } from './routes/health.js';

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: true,
  });

  // Register plugins
  await app.register(cors, {
    origin: process.env.CORS_ORIGIN || '*',
  });

  // Register routes
  await app.register(healthRoutes, { prefix: '/api' });
  await app.register(userRoutes, { prefix: '/api/users' });
  await app.register(itemRoutes, { prefix: '/api/items' });

  return app;
}
