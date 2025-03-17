import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class SessionService {
  constructor(private prisma: PrismaService) {}

  async createSession(userId: number, accessToken: string, name: string, avatar: string) {
    const decodedToken = jwt.verify(accessToken, process.env.JWT_SECRET!) as any;

    return this.prisma.session.upsert({
      where: { userId },
      update: { 
        accessToken, 
        expiresAt: new Date(decodedToken.exp * 1000), 
        name, 
        avatar },
      create: { 
        userId, 
        accessToken, 
        expiresAt: new Date(decodedToken.exp * 1000),
        name, 
        avatar 
      },
    });
  }

  async getSession(userId: number) {
    return this.prisma.session.findUnique({ 
      where: { 
        userId
      } 
    });
  }

  async deleteSession(userId: number) {
    return this.prisma.session.delete({ where: { userId } });
  }
}
