import { buildServer } from '@/app/server';

describe('Health Route', () => {
  it('should return 200 with status ok', async () => {
    const server = await buildServer();
    await server.ready();

    const response = await server.inject({
      method: 'GET',
      url: '/v1/health',
    });

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.payload)).toEqual({
      status: 'ok',
      timestamp: expect.any(String),
    });

    await server.close();
  });
});
