import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({
      log: ['query', 'info', 'warn', 'error'],
      errorFormat: 'pretty',
    });
  }

  async onModuleInit() {
    await this.$connect();
    console.log('🔗 Connected to PostgreSQL database');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('🔗 Disconnected from PostgreSQL database');
  }

  async cleanDatabase() {
    const modelNames = Reflect.ownKeys(this).filter(
      key => key[0] !== '_' && key !== 'constructor' && typeof this[key as string] === 'object',
    );

    return Promise.all(
      modelNames.map((modelName) => {
        const model = this[modelName as keyof this] as any;
        if (model.deleteMany) {
          return model.deleteMany({});
        }
      }),
    );
  }
}
