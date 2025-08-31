import { PrismaClient } from '@prisma/client';

// Create a global variable to store the Prisma client
declare global {
  var prisma: PrismaClient | undefined;
}

// Create Prisma client singleton to prevent multiple instances in development
const prisma = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalThis.prisma = prisma;
}

export { prisma };

// Type exports for better TypeScript support
export type {
  Video,
  Channel,
  SearchKeyword,
  UserFavorite,
  VideoAnalytics,
  CollectionLog,
  SystemSetting,
} from '@prisma/client';