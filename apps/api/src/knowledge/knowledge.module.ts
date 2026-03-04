import { Module } from "@nestjs/common";
import { KnowledgeController } from "./knowledge.controller";
import { KnowledgeService } from "./knowledge.service";
import { PrismaModule } from "../prisma/prisma.module";
import { QueueModule } from "../queue/queue.module";
import { KnowledgeEventsService } from "./knowledge-events.service";

@Module({
    imports:[PrismaModule,QueueModule],
    controllers:[KnowledgeController],
    providers:[KnowledgeService,KnowledgeEventsService]
})

export class KnowledgeModule{}