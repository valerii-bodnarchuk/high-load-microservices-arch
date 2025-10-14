import { FastifyPluginAsync } from 'fastify';
import fp from 'fastify-plugin';
import { connect, NatsConnection } from 'nats';
import { config } from '@/config';

const natsPlugin: FastifyPluginAsync = async (server) => {
  const nc: NatsConnection = await connect({ servers: config.NATS_URL });
  server.decorate('nats', nc);
  server.addHook('onClose', async () => {
    await nc.drain();
  });
};

export default fp(natsPlugin, { name: 'nats' });
