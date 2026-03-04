import { Injectable } from '@nestjs/common';
import { prisma } from '@repo/db/server';

@Injectable()
export class PrismaService {
  get client() {
    return prisma;
  }
}
