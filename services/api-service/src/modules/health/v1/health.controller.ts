import { FastifyRequest, FastifyReply } from 'fastify';
import { HealthService } from './health.service';

export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  async getHealth(req: FastifyRequest, reply: FastifyReply) {
    const healthStatus = await this.healthService.getHealth();
    return reply.send(healthStatus);
  }
}
