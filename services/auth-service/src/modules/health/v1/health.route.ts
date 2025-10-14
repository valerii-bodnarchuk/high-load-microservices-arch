import { FastifyPluginAsync } from 'fastify';
import { HealthService } from './health.service';

const healthRoutes: FastifyPluginAsync = async (server) => {
  const svc = new HealthService();
  server.get('/health', async (_req, reply) => {
    return reply.send(await svc.getHealth());
  });
};

export default healthRoutes;
