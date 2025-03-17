import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { SessionService } from './session.service';
import * as jwt from 'jsonwebtoken';
import { Session } from './entities/session.entity';
import { Request } from 'express';

@Resolver(() => Session)
export class SessionResolver {
  constructor(private sessionService: SessionService) {}

  // ✅ Mutation to Create Session (store in DB)
  @Mutation(() => Session)
  createSession(
    @Args('accessToken') accessToken: string,
    @Args('name') name: string,
    @Args('avatar') avatar: string,
  ) {
    const decoded = jwt.verify(accessToken, process.env.JWT_SECRET!) as any;
    console.log("Decoded", decoded);
    const userId = decoded.sub
    
    return this.sessionService.createSession(userId, accessToken, name, avatar);
  }

  // ✅ Query to Get Session Data (returns name, avatar, etc.)
  @Query(() => Session, { nullable: true })
  getSession(@Context() ctx: { req: Request}) {
    const authHeader = ctx.req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    console.log("Decoded GET", decoded);
    
    const userId = decoded.sub

    return this.sessionService.getSession(userId);
  }

  // ✅ Mutation to Delete Session
  @Mutation(() => Boolean)
  async deleteSession(@Context() ctx: {req: Request}) {
    const authHeader = ctx.req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) return false;

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    const userId = decoded.sub;
    await this.sessionService.deleteSession(userId);
    return true;
  }
}
