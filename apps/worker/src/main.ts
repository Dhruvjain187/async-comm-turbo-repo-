import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { QueueService } from './queue/queue.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  console.log("App fully initialized");

  // const queueService = app.get(QueueService);

  // console.log("QueueService from app.get =", queueService);

  // await queueService.startConsumer();

  console.log("Worker started...");
}

bootstrap();