// lib/prisma.ts
import { PrismaClient } from "../app/generated/prisma";

const getPrisma = () => new PrismaClient();

const globalForPrismaClient = global as unknown as {
  prismaClient: ReturnType<typeof getPrisma>;
};

const prisma = globalForPrismaClient.prismaClient || getPrisma();

if (process.env.NODE_ENV !== "production")
  globalForPrismaClient.prismaClient = prisma;

export default prisma;
