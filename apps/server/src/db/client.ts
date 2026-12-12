import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { config } from '../config.js';

mkdirSync(dirname(config.db), { recursive: true });

const connection = new Database(config.db);

connection.pragma('foreign_keys = ON');

export const db = drizzle(connection);

migrate(db, { migrationsFolder: 'apps/server/migrations' });
