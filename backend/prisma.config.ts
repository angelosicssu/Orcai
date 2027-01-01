import { config as loadEnv } from 'dotenv';
import { fileURLToPath } from 'node:url';
import { definePrismaConfig } from 'prisma/config';
import { defineConfig as definePostgresConfig } from '@prisma/orm-postgres/config';

loadEnv({ path: fileURLToPath(new URL('../.env', import.meta.url)) });

export default definePrismaConfig({
  orm: definePostgresConfig({
    contract: './prisma/contract.prisma',
    output: './src/prisma',
    db: {
      connection: process.env['DATABASE_URL'],
    },
  }),
  skills: {
    check: false,
  },
});
