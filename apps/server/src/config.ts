import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

if (existsSync('.env')) {
	process.loadEnvFile();
}

export const config = {
	port: Number(process.env.PORT || 3000),
	db: resolve(process.env.DATABASE_PATH || 'storage/database.sqlite'),
	mocks: resolve('apps/server/mocks'),
};
