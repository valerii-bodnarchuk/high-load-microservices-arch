import { asClass, asValue, createContainer, Lifetime, InjectionMode } from 'awilix';
import { config, Config } from '@/config';
import { HealthService } from '@/modules/health/v1/health.service';
import { HealthController } from '@/modules/health/v1/health.controller';

// Add any new dependencies to this interface
export interface Cradle {
  config: Config;
  healthService: HealthService;
  healthController: HealthController;
}

export const container = createContainer<Cradle>({
  injectionMode: InjectionMode.CLASSIC,
});

// Register the configuration as a value
container.register({
  config: asValue(config),
});

// Register services and controllers
container.register({
  healthService: asClass(HealthService, { lifetime: Lifetime.SINGLETON }),
  healthController: asClass(HealthController, { lifetime: Lifetime.SINGLETON }),
});
