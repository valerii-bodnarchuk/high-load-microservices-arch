import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import { StringCodec } from 'nats';

const sc = StringCodec();

const eventsRoutes: FastifyPluginAsync = async (server) => {
  server.post('/events/login', async (req, reply) => {
    const body = (req as FastifyRequest<{ Body: any }>).body ?? { userId: 'demo-user' };
    const payload = {
      type: 'auth.login',
      at: new Date().toISOString(),
      data: body,
    };
    server.nats.publish('auth.login', sc.encode(JSON.stringify(payload)));
    return reply.send({ published: true });
  });
};

export default eventsRoutes;
