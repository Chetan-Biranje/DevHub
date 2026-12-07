import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/client';

const clients = globalThis as typeof globalThis & { devhubDb?: PrismaClient };
export const db = clients.devhubDb ??= new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});
