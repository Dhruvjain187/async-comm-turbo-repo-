import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { PublisherService } from "../queue/publisher.service";

@Injectable()
export class KnowledgeService{
    constructor(private prisma:PrismaService,private queueService:PublisherService) {}

    async create(userId:string,data:any){
        const item=await this.prisma.client.knowledgeItem.create({
            data:{
            title:data.title,
            sourceUrl:data.sourceUrl,
            content:data.content,
            status:'PENDING',
            userId
        }
        })

        if(data.sourceUrl){
            await this.queueService.publish({
                id:item.id,
                title:data.title
            })
        }

        return item;
    }

    async findAll(userId:string){
        const data=this.prisma.client.knowledgeItem.findMany({
            where:{
                userId
            },
            orderBy:{createdAt:'desc'}
        })

        return data;
    } 

    async findOne(userId:string,id:string){
        const data=this.prisma.client.knowledgeItem.findFirst({
            where:{
                id,
                userId
            },
            include:{
                jobs:true
            }
        })

        return data
    }
}