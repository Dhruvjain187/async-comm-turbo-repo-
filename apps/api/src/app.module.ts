import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { TestModule } from './test/test.module';
import { KnowledgeModule } from './knowledge/knowledge.module';
import {ConfigModule} from "@nestjs/config"

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    }),
    PrismaModule, TestModule,KnowledgeModule],
})
export class AppModule {}
