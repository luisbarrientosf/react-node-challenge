import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor(config: ConfigService) {
    super({
      adapter: new PrismaPg({
        // Trim stray whitespace/newlines (e.g. from a secret created with echo).
        connectionString: config.getOrThrow<string>('DATABASE_URL').trim(),
      }),
    });
  }

  async onModuleInit() {
    // Don't crash on boot if the database is unreachable: the API still
    // starts listening, /api/health reports "database: down" and Prisma
    // retries on the next query.
    try {
      await this.$connect();
    } catch (error) {
      this.logger.error(
        `Could not connect to the database: ${(error as Error).message}`,
      );
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
