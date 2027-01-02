import { ValidationPipe } from '@nestjs/common';
import { randomBytes, randomUUID } from 'node:crypto';
import { NestFactory } from '@nestjs/core';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

describe('POST /identity/register', () => {
  let app: INestApplication;
  const testEmails: string[] = [];

  beforeAll(async () => {
    process.env['JWT_SECRET'] ??= randomBytes(32).toString('base64url');
    app = await NestFactory.create(AppModule, { logger: false });
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    const prisma = app.get(PrismaService);
    for (const email of testEmails) {
      const user = await prisma.db.orm.public.User.first({ email });
      if (user) {
        await prisma.db.orm.public.RefreshToken.where({ userId: user.id }).deleteAll();
      }
      await prisma.db.orm.public.User.where({ email }).deleteFirst();
    }
    await app.close();
  });

  it('registers a user and normalizes name and email', async () => {
    const password = 'senha-forte-123';
    const email = `ana-${randomUUID()}@example.com`;
    testEmails.push(email);
    const response = await request(app.getHttpServer())
      .post('/identity/register')
      .send({ name: '  Ana  ', email: ` ${email.toUpperCase()} `, password })
      .expect('Content-Type', /json/)
      .expect(201);

    expect(response.body).toEqual({ name: 'Ana', email });
    expect(Object.keys(response.body).sort()).toEqual(['email', 'name']);
    expect(JSON.stringify(response.body)).not.toContain(password);
    expect(JSON.stringify(response.body)).not.toMatch(/[a-f0-9]{32}:[a-f0-9]{128}/);
  });

  it.each([
    ['empty name', { name: ' ', email: 'valid@example.com', password: 'senha-forte-123' }],
    ['name over 100 characters', { name: 'a'.repeat(101), email: 'valid@example.com', password: 'senha-forte-123' }],
    ['invalid email', { name: 'Ana', email: 'not-an-email', password: 'senha-forte-123' }],
    ['email over 254 characters', { name: 'Ana', email: `${'a'.repeat(243)}@example.com`, password: 'senha-forte-123' }],
    ['password shorter than 8 characters', { name: 'Ana', email: 'valid@example.com', password: 'short' }],
    ['password longer than 128 characters', { name: 'Ana', email: 'valid@example.com', password: 'a'.repeat(129) }],
    ['missing required field', { name: 'Ana', email: 'valid@example.com' }],
    ['unexpected field', { name: 'Ana', email: 'valid@example.com', password: 'senha-forte-123', role: 'admin' }],
  ])('rejects %s', async (_scenario, body) => {
    const response = await request(app.getHttpServer())
      .post('/identity/register')
      .send(body)
      .expect(400);

    expect(response.body).toHaveProperty('statusCode', 400);
    expect(JSON.stringify(response.body)).not.toContain('senha-forte-123');
  });

  it('rejects a duplicate email even when casing and surrounding spaces differ', async () => {
    const email = `dup-${randomUUID()}@example.com`;
    testEmails.push(email);
    const payload = { name: 'Ana', email, password: 'senha-forte-123' };
    await request(app.getHttpServer()).post('/identity/register').send(payload).expect(201);

    const response = await request(app.getHttpServer())
      .post('/identity/register')
      .send({
        ...payload,
        name: 'Outra pessoa',
        email: ` ${email.toUpperCase()} `,
      })
      .expect(409);

    expect(response.body).toMatchObject({ statusCode: 409 });
    expect(JSON.stringify(response.body)).not.toContain(payload.password);
    expect(JSON.stringify(response.body)).not.toMatch(/[a-f0-9]{32}:[a-f0-9]{128}/);
  });

  it('logs in with valid credentials and returns short-lived access and refresh tokens', async () => {
    const email = `login-${randomUUID()}@example.com`;
    const password = 'senha-forte-123';
    testEmails.push(email);
    await request(app.getHttpServer())
      .post('/identity/register')
      .send({ name: 'Ana', email, password })
      .expect(201);

    const response = await request(app.getHttpServer())
      .post('/identity/login')
      .send({ email: ` ${email.toUpperCase()} `, password })
      .expect('Content-Type', /json/)
      .expect(201);

    expect(response.body).toMatchObject({
      tokenType: 'Bearer',
      expiresIn: 900,
      refreshExpiresIn: 604800,
    });
    expect(response.body.accessToken).toEqual(expect.any(String));
    expect(response.body.refreshToken).toEqual(expect.any(String));
    expect(JSON.stringify(response.body)).not.toContain(password);
    const claims = JSON.parse(
      Buffer.from(response.body.accessToken.split('.')[1], 'base64url').toString('utf8'),
    ) as { sub: string; email: string; iat: number; exp: number };
    expect(claims.email).toBe(email);
    expect(claims.exp - claims.iat).toBe(900);
  });

  it.each([
    ['wrong password', 'senha-errada-123', `login-${randomUUID()}@example.com`],
    ['unknown email', 'senha-forte-123', `missing-${randomUUID()}@example.com`],
  ])('rejects login with %s using the same response', async (_scenario, password, email) => {
    const registeredEmail = `login-invalid-${randomUUID()}@example.com`;
    testEmails.push(registeredEmail);
    await request(app.getHttpServer())
      .post('/identity/register')
      .send({ name: 'Ana', email: registeredEmail, password: 'senha-forte-123' })
      .expect(201);

    const response = await request(app.getHttpServer())
      .post('/identity/login')
      .send({ email: _scenario === 'wrong password' ? registeredEmail : email, password })
      .expect(401);

    expect(response.body).toMatchObject({
      statusCode: 401,
      message: 'E-mail ou senha inválidos.',
    });
    expect(JSON.stringify(response.body)).not.toContain(password);
  });

  it.each([
    ['invalid email', { email: 'not-an-email', password: 'senha-forte-123' }],
    ['short password', { email: 'ana@example.com', password: 'curta' }],
    ['missing password', { email: 'ana@example.com' }],
    ['unexpected field', { email: 'ana@example.com', password: 'senha-forte-123', role: 'admin' }],
  ])('rejects login with %s payload', async (_scenario, body) => {
    await request(app.getHttpServer()).post('/identity/login').send(body).expect(400);
  });

  it('rotates refresh tokens and invalidates the previous token', async () => {
    const email = `rotate-${randomUUID()}@example.com`;
    const password = 'senha-forte-123';
    testEmails.push(email);
    await request(app.getHttpServer())
      .post('/identity/register')
      .send({ name: 'Ana', email, password })
      .expect(201);

    const login = await request(app.getHttpServer())
      .post('/identity/login')
      .send({ email, password })
      .expect(201);
    const originalRefreshToken = login.body.refreshToken as string;

    const refresh = await request(app.getHttpServer())
      .post('/identity/refresh')
      .send({ refreshToken: originalRefreshToken })
      .expect(201);

    expect(refresh.body.refreshToken).toEqual(expect.any(String));
    expect(refresh.body.refreshToken).not.toBe(originalRefreshToken);
    expect(refresh.body.tokenType).toBe('Bearer');
    expect(refresh.body.expiresIn).toBe(900);
    expect(refresh.body.refreshExpiresIn).toBe(604800);

    await request(app.getHttpServer())
      .post('/identity/refresh')
      .send({ refreshToken: originalRefreshToken })
      .expect(401);

    await request(app.getHttpServer())
      .post('/identity/refresh')
      .send({ refreshToken: refresh.body.refreshToken })
      .expect(401);
  });

  it('allows only one concurrent refresh and revokes the family on token reuse', async () => {
    const email = `concurrent-refresh-${randomUUID()}@example.com`;
    const password = 'senha-forte-123';
    testEmails.push(email);
    await request(app.getHttpServer())
      .post('/identity/register')
      .send({ name: 'Ana', email, password })
      .expect(201);
    const login = await request(app.getHttpServer())
      .post('/identity/login')
      .send({ email, password })
      .expect(201);

    const attempts = await Promise.all(
      [1, 2].map(() =>
        request(app.getHttpServer())
          .post('/identity/refresh')
          .send({ refreshToken: login.body.refreshToken }),
      ),
    );
    const success = attempts.filter((response) => response.status === 201);
    const rejected = attempts.filter((response) => response.status === 401);

    expect(success).toHaveLength(1);
    expect(rejected).toHaveLength(1);
    await request(app.getHttpServer())
      .post('/identity/refresh')
      .send({ refreshToken: success[0]!.body.refreshToken })
      .expect(401);
  });

  it('rejects malformed refresh requests', async () => {
    await request(app.getHttpServer())
      .post('/identity/refresh')
      .send({ refreshToken: 'too-short' })
      .expect(400);
  });
});
