import { buildServer } from './server';
import { config } from '@/config';

async function start() {
  const server = await buildServer();

  try {
    await server.listen({
      port: config.PORT,
      host: config.HOST,
    });
    const address = server.server.address();
    const port = typeof address === 'string' ? address : address?.port;
    server.log.info(`Auth service listening at http://${config.HOST}:${port}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
}

start();
