import {Injectable,OnModuleInit} from "@nestjs/common"
import * as amqp from 'amqplib'
import { ScraperService } from "../scraper/scraper.service";
import { OllamaService } from "../ollama/ollama.service";
import { PrismaService } from "../prisma/prisma.service";

const MAX_RETRIES=3;

@Injectable()
export class QueueService {
    
    async onModuleInit() {
        await this.startConsumer();
    }

    // constructor(private readonly scraperService: ScraperService) {
    //     console.log("QueueService created.");
    //     console.log("Injected scraperService =", scraperService);
    // }

    constructor(
        private readonly ollamaService: OllamaService,
        private readonly prisma: PrismaService,

    ) {}

    async startConsumer(){
        const connection=await amqp.connect('amqp://admin:admin@localhost:5672');
        const channel=await connection.createChannel();
        
        // await channel.prefetch(3);
        await channel.prefetch(1);

        await channel.assertExchange('main.exchange','direct',{
            durable:true,
        })

        await channel.assertExchange('retry.exchange','direct',{
            durable:true
        })

        await channel.assertExchange('dlx.exchange','direct',{
            durable:true
        })

        await channel.assertQueue('main.queue',{
            durable:true,
            deadLetterExchange:'retry.exchange',
            deadLetterRoutingKey:'retry'
        })

        await channel.assertQueue('retry.queue',{
            durable:true,
            messageTtl:5000,
            deadLetterExchange:'main.exchange',
            deadLetterRoutingKey:'main'
        })

        await channel.assertQueue('dead.queue',{
            durable:true
        })

        await channel.bindQueue('main.queue','main.exchange','main');
        await channel.bindQueue('retry.queue','retry.exchange','retry');
        await channel.bindQueue('dead.queue','dlx.exchange','dead');

        console.log('Queues & Exchange asserted...');
        console.log('Worker listening to main.queue...');
        

        // await channel.consume('main.queue',async(msg)=>{
        //     if(!msg) return

        //     console.log(`msg=${msg}`)

        //     try{
        //         const data=JSON.parse(msg.content.toString());
        //         console.log('Processing job:',data);

        //         const scraperService = this.scraperService;
        //         const result=await scraperService.scrape(data.url);

        //         console.log('Scraped:',result);
        //         channel.ack(msg);
        //     } catch(error){
        //         console.error("SCRAPE ERROR:", error);
        //         const retries=this.getRetryCount(msg);

        //         if(retries>=MAX_RETRIES){
        //             console.log('Max retries reached -> DLQ');
        //             // channel.nack(msg,false,false)

        //             channel.publish(
        //                 'dlx.exchange',
        //                 'dead',
        //                 msg.content,
        //                 {persistent:true}
        //             )

        //             channel.ack(msg);
        //         } else{
        //             console.log('Retrying...');
        //             channel.nack(msg,false,false)
        //         }
        //     }
        // })

        await channel.consume('main.queue', async (msg) => {
            if (!msg) return;

            const data = JSON.parse(msg.content.toString());
            const { id, title } = data;

            try {
                console.log('Processing job:', id);

                //Mark as PROCESSING
                await this.prisma.client.knowledgeItem.update({
                where: { id },
                data: { status: 'PROCESSING' },
                });

                //Generate AI content
                const result = await this.ollamaService.generate(
                `Generate detailed content about: ${title}`
                );

                //Mark as COMPLETED
                await this.prisma.client.knowledgeItem.update({
                where: { id },
                data: {
                    status: 'READY',
                    content: result,
                },
                });

                console.log("response===",result)

                channel.ack(msg);

            } catch (error) {
                console.error("AI ERROR:", error);

                const retries = this.getRetryCount(msg);

                if (retries >= MAX_RETRIES) {
                console.log('Max retries reached -> DLQ');

                // Mark as FAILED
                await this.prisma.client.knowledgeItem.update({
                    where: { id },
                    data: { status: 'FAILED' },
                });

                channel.publish(
                    'dlx.exchange',
                    'dead',
                    msg.content,
                    { persistent: true }
                );

                channel.ack(msg);
                } else {
                console.log('Retrying...');
                channel.nack(msg, false, false);
                }
            }
        });
    }

    getRetryCount(msg:any):number{
        const deaths=msg.properties.headers['x-death'];
        if(!deaths) return 0;
        return deaths[0].count||0;
    }
}