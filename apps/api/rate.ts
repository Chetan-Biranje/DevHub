import Redis from 'ioredis';

const clients = globalThis as typeof globalThis & { devhubRedis?: Redis };
export async function allow(key: string, limit: number, seconds: number) {
  const address = process.env.REDIS_URL;
  if (!address) throw new Error('Redis configuration is required');
  const redis = clients.devhubRedis ??= new Redis(address, {
    connectTimeout: 1500, commandTimeout: 2000, maxRetriesPerRequest: 1,
  });
  const count = await redis.eval(
    "local n = redis.call('INCR', KEYS[1]); if n == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end; return n",
    1, `devhub:limit:${key}`, seconds,
  );
  return Number(count) <= limit;
}
