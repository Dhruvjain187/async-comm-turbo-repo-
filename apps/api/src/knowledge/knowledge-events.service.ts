import { Injectable } from "@nestjs/common";
import { Subject } from "rxjs";

@Injectable()
export class KnowledgeEventsService{
    private subject=new Subject<any>();

    emitUpdate(data:any){
        this.subject.next(data);
    }

    getStream(){
        return this.subject.asObservable();
    }
}