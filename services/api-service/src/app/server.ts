import fastify from 'fastify';
import { FastifyAwilixOptions, fastifyAwilixPlugin } from '@fastify/awilix';
import helmet from '@fastify/helmet';
import cors from '@fastify/cors';
import { asValue } from 'awilix';
import { config } from '@/config';
import { HealthService } from '@/modules/health/v1/health.service';
import { HealthController } from '@/modules/health/v1/health.controller';
import healthRoutes from '@/modules/health/v1/health.route';
import natsPlugin from '@/plugins/nats';
import eventsRoutes from '@/modules/events/v1/events.route';

export async function buildServer() {
  const server = fastify({
    logger: {
      level: config.LOG_LEVEL,
      transport: config.NODE_ENV === 'development' ? { target: 'pino-pretty' } : undefined,
    },
  });

  // Register DI container plugin (creates server.diContainer)
  await server.register(fastifyAwilixPlugin, {
    disposeOnClose: true,
    disposeOnResponse: false,
  } as FastifyAwilixOptions);

  // Create instances and register as values to avoid resolution issues
  const healthService = new HealthService();
  const healthController = new HealthController(healthService);

  server.diContainer.register({
    config: asValue(config),
    healthService: asValue(healthService),
    healthController: asValue(healthController),
  });

  // Register essential plugins
  await server.register(helmet);
  await server.register(cors);
  await server.register(natsPlugin);

  // Register application routes
  await server.register(healthRoutes);
  await server.register(eventsRoutes);

  return server;
}
