import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request,
  Patch,
} from '@nestjs/common';
import { WorkspaceService } from './workspace.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';


@Controller('workspaces')
@UseGuards(JwtAuthGuard)

export class WorkspaceController {
  constructor(private workspace: WorkspaceService) {}

  @Post()
  create(@Body() body: CreateWorkspaceDto, @Request() req) {
    return this.workspace.create(body.name, req.user.userId);
  }

  @Get()
  my(@Request() req) {
    return this.workspace.myWorkspaces(req.user.userId);
  }
  
}

