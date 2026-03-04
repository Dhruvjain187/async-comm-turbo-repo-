import {Injectable,OnModuleInit} from "@nestjs/common"
import * as amqp from 'amqplib';
import { Channel,Connection } from "amqplib";

@Injectable()
export class PublisherService implements OnModuleInit{
    private channel!:Channel;

    async onModuleInit() {
        const connection=await amqp.connect('amqp://admin:admin@localhost:5672');
        this.channel=await connection.createChannel()

        await this.channel.assertExchange('main.exchange','direct',{
            durable:true
        })
    }


    async publish(message:any){
        this.channel.publish(
            'main.exchange',
            'main',
            Buffer.from(JSON.stringify(message)),
            {persistent:true}
        )
    }
}