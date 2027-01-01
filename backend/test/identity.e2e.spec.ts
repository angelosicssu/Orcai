import { ValidationPipe } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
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
});
