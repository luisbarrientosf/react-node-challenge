import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PostsService } from './posts.service.js';

describe('PostsService', () => {
  let service: PostsService;
  const prisma = {
    post: { findMany: vi.fn(), create: vi.fn(), delete: vi.fn() },
  };
  const post = {
    id: 1,
    name: 'Post 1',
    description: 'Hola',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [PostsService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    service = module.get(PostsService);
  });

  it('lists every post', async () => {
    prisma.post.findMany.mockResolvedValue([post]);
    await expect(service.findAll()).resolves.toEqual([post]);
  });

  it('returns the created post', async () => {
    prisma.post.create.mockResolvedValue(post);
    await expect(
      service.create({ name: 'Post 1', description: 'Hola' }),
    ).resolves.toEqual(post);
    expect(prisma.post.create).toHaveBeenCalledWith({
      data: { name: 'Post 1', description: 'Hola' },
    });
  });

  it('returns the deleted post', async () => {
    prisma.post.delete.mockResolvedValue(post);
    await expect(service.remove(1)).resolves.toEqual(post);
  });

  it('throws 404 when the post does not exist', async () => {
    prisma.post.delete.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('not found', {
        code: 'P2025',
        clientVersion: 'test',
      }),
    );
    await expect(service.remove(99)).rejects.toBeInstanceOf(NotFoundException);
  });
});
