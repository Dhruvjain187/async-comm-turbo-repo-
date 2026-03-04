import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from "@nestjs/common";
import * as jwt from 'jsonwebtoken';
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class AuthGuard implements CanActivate{
    constructor(private prisma:PrismaService){}

    async canActivate(context:ExecutionContext):Promise<boolean>{
        const request=context.switchToHttp().getRequest();
        console.log("here")

        const authHeader=request.headers['authorization'];

        if(!authHeader){
            throw new UnauthorizedException('No token provided');
        }

        const token=authHeader.split(' ')[1];
        console.log("token=",token)
        try{
            const secret = process.env.JWT_SECRET as string;
            // const secret='some_long_random_string'
            console.log("secret=",secret)
            if (!secret) {
                throw new Error("JWT_SECRET not defined");
            }

            const decoded=jwt.verify(token,secret) as jwt.JwtPayload & { id: string };
            // console.log("decoded=",decoded)
            
            const user=await this.prisma.client.user.findUnique({
                where:{id:decoded.id},
                select: {
                    id: true,
                    email: true,
                    name: true,
                },
            })

            console.log("user=",user)

            if(!user){
                throw new UnauthorizedException('user no longer exists');
            }
            
            request.user=user;
            return true
        } catch(err){
            throw new UnauthorizedException('Invalid token')
        }
    }
}