import { FastifyInstance } from 'fastify';
import type { ApiResponse } from '@repo/shared-types';

interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  version: string;
}

export async function healthRoutes(app: FastifyInstance) {
  app.get<{ Reply: ApiResponse<HealthStatus> }>('/health', async () => {
    return {
      success: true,
      data: {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: process.env.npm_package_version || '0.0.1',
      },
    };
  });
}
