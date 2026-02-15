import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WorkspaceService {
  constructor(private prisma: PrismaService) {}

  // create workspace
  async create(name: string, ownerId: string) {
    return this.prisma.workspace.create({
      data: {
        name,
        ownerId,
        members: {
          connect: { id: ownerId }, // ✅ string
        },
      },
    });
  }

  // list my workspaces
  async myWorkspaces(userId: string) {
    return this.prisma.workspace.findMany({
      where: {
        members: {
          some: { id: userId }, // ✅ string
        },
      },
    });
  }
  addMember(workspaceId: string, userId: string, role: 'ADMIN' | 'MEMBER') {
  return this.prisma.workspaceMember.create({
    data: {
      workspaceId,
      userId,
      role,
    },
  });
}

}
