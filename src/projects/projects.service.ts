import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  create(data: { name: string; workspaceId: string }) {
    return this.prisma.project.create({ data });
  }

  async findAll(
  userId: string,
  pagination: PaginationDto & { search?: string },
) {
  const page = pagination.page || 1;
  const limit = Math.min(pagination.limit || 10, 50);
  const skip = (page - 1) * limit;
  const search = pagination.search || '';

  const where = {
    name: {
      contains: search,
      mode: 'insensitive' as const,
    },
    workspace: {
      members: {
        some: {
          userId: userId,
        },
      },
    },
  };

  const [data, total] = await Promise.all([
    this.prisma.project.findMany({
      skip,
      take: limit,
      where,
      orderBy: { createdAt: 'desc' },
    }),
    this.prisma.project.count({ where }),
  ]);

  return {
    data,
    meta: {
      total,
      page,
      lastPage: Math.ceil(total / limit),
    },
  };
}


  findOne(id: string) {
    return this.prisma.project.findUnique({
      where: { id },
      include: {
        workspace: true,
        tasks: true,
      },
    });
  }

  update(id: string, data: any) {
    return this.prisma.project.update({
      where: { id },
      data,
    });
  }
async remove(projectId: string, userId: string) {
  const project = await this.prisma.project.findUnique({
    where: { id: projectId },
    include: { workspace: true },
  });

  if (!project) {
    throw new NotFoundException('Project not found');
  }

  const membership = await this.prisma.workspaceMember.findUnique({
    where: {
      userId_workspaceId: {
        userId,
        workspaceId: project.workspaceId,
      },
    },
  });

  if (!membership || membership.role !== 'ADMIN') {
    throw new ForbiddenException('Not authorized');
  }

  return this.prisma.project.delete({
    where: { id: projectId },
  });
}

  
}
