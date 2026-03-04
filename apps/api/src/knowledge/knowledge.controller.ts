import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    UseGuards,
    Req,
    Sse
} from "@nestjs/common"
import { KnowledgeService } from "./knowledge.service"
import { AuthGuard } from "../auth/auth.guard"
import { KnowledgeEventsService } from "./knowledge-events.service"
import { Observable,map } from "rxjs"


@Controller('knowledge')
@UseGuards(AuthGuard)
export class KnowledgeController{
    constructor(private knowledgeService:KnowledgeService,private eventsService:KnowledgeEventsService){}

    @Post()
    async create(@Req() req:any,@Body() body:any){
        return this.knowledgeService.create(req.user.id,body)
    }

    @Get()
    async findAll(@Req() req:any){
        console.log("req.id=",req.user.id)
        return this.knowledgeService.findAll(req.user.id)
    }    

    @Get(':id')
    async findOne(@Req() req:any,@Param('id') id:string){
        return this.knowledgeService.findOne(req.user.id,id)
    }


    @Sse('stream')
    stream():Observable<any>{
        return this.eventsService.getStream().pipe(
            map((data)=>({
                data
            }))
        )
    }
}