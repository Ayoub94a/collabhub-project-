import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WorkspaceService {
  constructor(private prisma: PrismaService) {}

  // create workspace
  async create(name: string, ownerId: number) {
    return this.prisma.workspace.create({
      data: {
        name,
        ownerId,
        members: {
          connect: { id: ownerId },
        },
      },
    });
  }

  // list my workspaces
  async myWorkspaces(userId: number) {
    return this.prisma.workspace.findMany({
      where: {
        members: {
          some: { id: userId },
        },
      },
    });
  }
}
