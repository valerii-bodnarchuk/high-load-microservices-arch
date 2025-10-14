import { Cradle } from './container';
import { AwilixContainer } from 'awilix';
import { NatsConnection } from 'nats';

declare module 'fastify' {
  interface FastifyInstance {
    diContainer: AwilixContainer<Cradle>;
    nats: NatsConnection;
  }
}

// Extend @fastify/awilix plugin options
declare module '@fastify/awilix' {
  export interface FastifyAwilixOptions {
    container: AwilixContainer<Cradle>;
    disposeOnClose?: boolean;
    disposeOnResponse?: boolean;
    asyncInit?: boolean;
    asyncDispose?: boolean;
    eagerInject?: boolean;
    strictBooleanEnforced?: boolean;
  }
}
