import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { WorkspaceService } from './workspace.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@UseGuards(JwtAuthGuard)
@Controller('workspaces')
export class WorkspaceController {
  constructor(private workspace: WorkspaceService) {}

  @Post()
  create(@Body() body: any, @Request() req) {
    return this.workspace.create(body.name, req.user.userId);
  }

  @Get()
  my(@Request() req) {
    return this.workspace.myWorkspaces(req.user.userId);
  }
}
