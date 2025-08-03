import { Controller, Get, Post, Put, Body, Param, Patch, Delete, Query, Req, UseGuards } from '@nestjs/common';
import { WorkspacesService } from './workspaces.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('workspaces')
@UseGuards(JwtAuthGuard)
export class WorkspacesController {
  constructor(private readonly wsService: WorkspacesService) {}

  @Get('slug')
  check(@Query('slug') slug: string) {
    return this.wsService.checkSlug(slug);
  }

//   @Get('slug/:slug')
//   checkByParam(@Param('slug') slug: string) {
//     return this.wsService.checkSlug(slug);
//   }

  @Post()
  create(@Req() req, @Body() dto: CreateWorkspaceDto) {
    return this.wsService.create(req.user.userId, dto);
  }

  @Get()
  findAll(@Req() req) {
    return this.wsService.findAll(req.user.userId);
  }

  @Get(':id')
  findOne(@Req() req, @Param('id') id: string) {
    return this.wsService.findOne(req.user.userId, id);
  }
  
 @Patch(':id')
  update(@Req() req, @Param('id') id: string, @Body() dto: UpdateWorkspaceDto) {
    return this.wsService.update(req.user.userId, id, dto);
  }

    @Put(':id')
    replace(
        @Req() req,
        @Param('id') id: string,
        @Body() dto: UpdateWorkspaceDto,
    ) {
        return this.wsService.update(req.user.userId, id, dto);
    }

  @Delete(':id')
  remove(@Req() req, @Param('id') id: string) {
    return this.wsService.remove(req.user.userId, id);
  }
}