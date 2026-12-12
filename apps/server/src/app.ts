import Fastify, { type FastifyError } from 'fastify';
import serve from '@fastify/static';
import { resolve } from 'node:path';
import { seed } from './db/seed.js';
import { menuRoutes } from './modules/menus.js';
import { dishRoutes } from './modules/dishes.js';
import { itemRoutes } from './modules/menu-items.js';

const failure = { error: 'Не удалось выполнить запрос' };

export const createApp = (preview = false) => {
	seed();

	const app = Fastify();

	app.setErrorHandler<FastifyError>((error, _req, res) => {
		return res.code(error.statusCode ?? 500).send(failure);
	});

	app.setNotFoundHandler((_req, res) => res.code(404).send(failure));

	if (preview) {
		app.register(serve, { root: resolve('apps/client/dist') });
	}

	for (const routes of [menuRoutes, dishRoutes, itemRoutes]) {
		app.register(routes, { prefix: '/api' });
	}

	return app;
};
