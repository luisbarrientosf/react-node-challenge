import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { CreatePostDto } from './dto/create-post.dto.js';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.post.findMany({ orderBy: { createdAt: 'asc' } });
  }

  create(dto: CreatePostDto) {
    return this.prisma.post.create({
      data: { name: dto.name, description: dto.description },
    });
  }

  async remove(id: number) {
    try {
      return await this.prisma.post.delete({ where: { id } });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Post ${id} not found`);
      }
      throw error;
    }
  }
}
