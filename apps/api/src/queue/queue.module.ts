import { Module } from "@nestjs/common";
import { PublisherService } from "./publisher.service";

@Module({
  providers: [PublisherService],
  exports: [PublisherService], // 👈 VERY IMPORTANT
})
export class QueueModule {}