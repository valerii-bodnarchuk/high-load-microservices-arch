import { FastifyPluginAsync } from 'fastify';

const healthRoutes: FastifyPluginAsync = async (server) => {
  const { healthController } = server.diContainer.cradle;

  server.get('/health', async (req, reply) => {
    return healthController.getHealth(req, reply);
  });
};

export default healthRoutes;
