import { FastifyPluginAsync } from 'fastify';
import { StringCodec } from 'nats';

const sc = StringCodec();

const authEventsPlugin: FastifyPluginAsync = async (server) => {
  const sub = server.nats.subscribe('auth.login');
  (async () => {
    for await (const m of sub) {
      try {
        const json = JSON.parse(sc.decode(m.data));
        server.log.info({ event: json }, 'auth.login event received');
        // handle event (e.g., issue token, audit log)
      } catch (err) {
        server.log.error({ err }, 'Failed to process auth.login');
      }
    }
  })();
};

export default authEventsPlugin;
