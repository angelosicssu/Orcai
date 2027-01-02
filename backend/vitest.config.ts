import { randomBytes } from 'node:crypto';
import { defineConfig } from 'vitest/config';

process.env['JWT_SECRET'] ??= randomBytes(32).toString('base64url');

export default defineConfig({});
