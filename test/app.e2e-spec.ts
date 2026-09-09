import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/users (GET)', () => {
    return request(app.getHttpServer())
      .get('/users')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThan(0);
      });
  });

  it('/users (POST) creates a user with valid payload', () => {
    return request(app.getHttpServer())
      .post('/users')
      .send({
        name: 'Dana Putra',
        email: 'dana@example.com',
        password: 'secret123',
        role: 'user',
      })
      .expect(201)
      .expect((res) => {
        expect(res.body).toMatchObject({
          name: 'Dana Putra',
          email: 'dana@example.com',
          role: 'user',
        });
        expect(res.body.id).toBeDefined();
      });
  });

  it('/users (POST) rejects invalid email', () => {
    return request(app.getHttpServer())
      .post('/users')
      .send({
        name: 'Dana',
        email: 'not-an-email',
        password: 'secret123',
      })
      .expect(400);
  });

  afterEach(async () => {
    await app.close();
  });
});
