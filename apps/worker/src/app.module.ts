import {Module} from "@nestjs/common"
import {QueueService} from './queue/queue.service';
// import { ScraperService } from "./scraper/scraper.service";
// import { BrowserService } from "./scraper/browser.service";
import { PrismaModule } from "./prisma/prisma.module";
import { OllamaModule } from "./ollama/ollama.module";

// @Module({
//     providers:[QueueService,ScraperService,BrowserService],
// })

@Module({
  imports: [
    PrismaModule,
    OllamaModule
  ],
  providers: [
    QueueService
  ],
})

export class AppModule{}