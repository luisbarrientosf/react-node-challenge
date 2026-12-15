import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

// Needs a running PostgreSQL with migrations applied.
describe('Posts (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  it('creates, lists and deletes a post', async () => {
    const server = app.getHttpServer();

    const created = await request(server)
      .post('/api/posts')
      .send({ name: '  E2E post ', description: 'Hola como estan' })
      .expect(201);
    expect(created.body).toMatchObject({
      id: expect.any(Number),
      name: 'E2E post',
      description: 'Hola como estan',
      createdAt: expect.any(String),
    });

    const list = await request(server).get('/api/posts').expect(200);
    expect(list.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: created.body.id }),
      ]),
    );

    const deleted = await request(server)
      .delete(`/api/posts/${created.body.id}`)
      .expect(200);
    expect(deleted.body).toEqual(created.body);

    await request(server).delete(`/api/posts/${created.body.id}`).expect(404);
  });

  it('rejects an invalid post', () => {
    return request(app.getHttpServer())
      .post('/api/posts')
      .send({ name: '', description: 'x', extra: true })
      .expect(400);
  });

  afterAll(async () => {
    await app.close();
  });
});
