import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Workspace } from '../entities/workspace.entity';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';

@Injectable()
export class WorkspacesService {
  constructor(
    @InjectRepository(Workspace)
    private readonly wsRepo: Repository<Workspace>,
  ) {}

  async create(ownerId: string, dto: CreateWorkspaceDto) {
    const exists = await this.wsRepo.findOneBy({ slug: dto.slug });
    if (exists) throw new ConflictException('Slug already taken');
    const ws = this.wsRepo.create({ ...dto, owner: { id: ownerId } as any });
    return this.wsRepo.save(ws);
  }

  findAll(ownerId: string) {
    return this.wsRepo.find({ where: { owner: { id: ownerId } } });
  }

  async findOne(ownerId: string, id: string) {
    const ws = await this.wsRepo.findOne({ where: { id, owner: { id: ownerId } } });
    if (!ws) throw new NotFoundException('Workspace not found');
    return ws;
  }

  async update(ownerId: string, id: string, dto: UpdateWorkspaceDto) {
    const ws = await this.findOne(ownerId, id);
    if (dto.slug && dto.slug !== ws.slug) {
      const conflict = await this.wsRepo.findOneBy({ slug: dto.slug });
      if (conflict) throw new ConflictException('Slug already taken');
    }
    Object.assign(ws, dto);
    return this.wsRepo.save(ws);
  }

  async remove(ownerId: string, id: string) {
    const ws = await this.findOne(ownerId, id);
    return this.wsRepo.remove(ws);
  }

  /**
   * Check slug availability and suggest next
   */
  async checkSlug(candidate: string) {
    const exists = await this.wsRepo.findOne({ where: { slug: candidate } });
    if (!exists) return { available: true };
    // if taken, find similar slugs
    const like = await this.wsRepo.find({ where: { slug: ILike(`${candidate}%`) } });
    const nums = like.map(w => {
      const m = w.slug.match(new RegExp(`^${candidate}(\\d+)$`));
      return m ? parseInt(m[1], 10) : 0;
    });
    const max = nums.length ? Math.max(...nums) : 0;
    return { available: false, suggestion: `${candidate}${max + 1}` };
  }
}