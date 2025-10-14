import fastify from 'fastify';
import helmet from '@fastify/helmet';
import cors from '@fastify/cors';
import { config } from '@/config';
import natsPlugin from '@/plugins/nats';
import healthRoutes from '@/modules/health/v1/health.route';
import authEventsPlugin from '@/modules/auth/v1/auth.events';

export async function buildServer() {
  const server = fastify({
    logger: {
      level: config.LOG_LEVEL,
      transport: config.NODE_ENV === 'development' ? { target: 'pino-pretty' } : undefined,
    },
  });

  await server.register(helmet);
  await server.register(cors);
  await server.register(natsPlugin);

  await server.register(healthRoutes);
  await server.register(authEventsPlugin);

  return server;
}
