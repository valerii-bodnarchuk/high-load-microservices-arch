export class HealthService {
  async getHealth() {
    return { status: 'ok', service: 'auth', timestamp: new Date().toISOString() };
  }
}
